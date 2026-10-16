// Contact form handler. Each submitted brief is posted to a Google Apps Script
// web app (docs/google-sheet-webhook.gs), which appends it as a row to a Google
// Sheet (record) and emails an alert from the owner's Gmail (instant notice).
// Everything goes over plain HTTPS fetch, so it runs on Cloudflare Workers,
// which can't reliably hold the SMTP connection Nodemailer needs.
//
// The visitor never waits on the webhook: a brief is validated synchronously
// (so bad input still gets a real error), the response goes out at once, and
// the sheet write runs afterwards via `after()` — on Cloudflare that is the
// Worker's waitUntil, which keeps the invocation alive for up to 30s after the
// response. Apps Script cold starts can take several seconds, which is why
// this isn't done inline.
import { after } from 'next/server'
import { EMAIL_RE, clientIp, createRateLimiter, isHoneypotHit } from '@/lib/form-guard'
import { backupLead, clearLeadBackup } from '@/lib/lead-backup'
import { TURNSTILE_ERROR, verifyTurnstile } from '@/lib/turnstile'

export const dynamic = 'force-dynamic'

// Read per request, not at module load: on Cloudflare Workers, env vars are
// bound to process.env when the request arrives.
const sheetConfig = () => ({
  url: process.env.SHEET_WEBHOOK_URL || '',
  token: process.env.SHEET_WEBHOOK_TOKEN || '',
})

const isRateLimited = createRateLimiter(5, 10 * 60 * 1000) // 5 per IP per 10 minutes

type Brief = {
  name: string
  email: string
  phone: string
  role: string
  company: string
  website: string
  type: string
  services: string
  timeline: string
  budget: string
  problem: string
  referral: string
}

// Appends one row to the Google Sheet (and triggers the alert email) through
// its Apps Script web app. Runs after the response, so it can afford to retry:
// Apps Script web apps occasionally fail on a cold start. The backoff keeps
// all attempts well inside the 30s waitUntil budget.
const RETRY_DELAYS_MS = [0, 2000, 5000]

async function appendToSheet(b: Brief, backupKey: string | null): Promise<void> {
  for (const delay of RETRY_DELAYS_MS) {
    if (delay) await new Promise(r => setTimeout(r, delay))
    if (await postToSheet(b)) return clearLeadBackup(backupKey)
  }
  // Every attempt failed. The visitor has already been told it was sent. The
  // copy in LEADS (lib/lead-backup.ts) stays; the log is the fallback in case
  // that write failed too.
  console.error('LEAD NOT SAVED — recover from LEADS KV or this log', backupKey, JSON.stringify(b))
}

async function postToSheet(b: Brief): Promise<boolean> {
  const { url, token } = sheetConfig()
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...b, token }),
      // 3 × 7s attempts + 7s of backoff = 28s, inside the 30s waitUntil budget.
      signal: AbortSignal.timeout(7000),
    })
    const out = await res.json().catch(() => ({}))
    // Only an explicit { ok: true } counts: an HTML page (Google login or error
    // page from a misconfigured deployment) parses to {} and must not clear the backup.
    if (!res.ok || out.ok !== true) {
      console.error('Sheet webhook error', res.status, out)
      return false
    }
    if (out.mailed === false) console.warn('Sheet row saved but alert email was not sent')
    return true
  } catch (err) {
    console.error('Sheet request failed', err)
    return false
  }
}

export async function POST(request: Request) {
  if (!sheetConfig().url) {
    // Setup detail goes to the logs, not to visitors.
    return Response.json({ error: 'Could not send your message. Please email us directly.' }, { status: 500 })
  }

  let data: Record<string, unknown>
  try {
    data = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Every field is capped so one request can't push a huge payload into the
  // sheet and alert email. `problem` is free text, so it gets more room.
  const get = (k: string, max = 300) => (typeof data[k] === 'string' ? (data[k] as string).trim().slice(0, max) : '')

  // Honeypot: real users never see or fill the `_gotcha` field. If it has a
  // value, it's a bot — pretend success so the bot gets no signal, but do nothing.
  // Logged so a misfiring honeypot (e.g. browser autofill) is visible, not silent.
  // Autofill can still copy a real value (e.g. the visitor's email) into it, so a
  // value that matches another field is treated as autofill, not a bot.
  const others = Object.entries(data).flatMap(([k, v]) => (k !== '_gotcha' && typeof v === 'string' ? [v] : []))
  if (isHoneypotHit(get('_gotcha'), others)) {
    console.warn('Contact form: submission dropped by honeypot', { email: get('email') ? '[provided]' : '[none]' })
    return Response.json({ ok: true })
  }

  // Rate limit by IP.
  const ip = clientIp(request)
  if (isRateLimited(ip)) {
    return Response.json({ error: 'Too many submissions. Please try again in a few minutes.' }, { status: 429 })
  }

  const brief: Brief = {
    name: get('name'),
    email: get('email'),
    phone: get('phone'),
    role: get('role'),
    company: get('company'),
    website: get('website'),
    type: get('type'),
    services: get('services'),
    timeline: get('timeline'),
    budget: get('budget'),
    problem: get('problem', 5000),
    referral: get('referral'),
  }
  if (!brief.name || !brief.email || !brief.problem) {
    return Response.json({ error: 'Name, email, and project details are required.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(brief.email)) {
    return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  if (!(await verifyTurnstile(get('cf-turnstile-response', 2048), 'contact', ip))) {
    return Response.json({ error: TURNSTILE_ERROR }, { status: 403 })
  }

  // Saved before replying, so the brief survives even if the sheet never gets it.
  const backupKey = await backupLead('contact', brief)
  after(() => appendToSheet(brief, backupKey))
  return Response.json({ ok: true })
}

// Warm-up ping. The form calls this as soon as a visitor starts filling it in,
// so the Worker is already running by the time they press submit.
export function GET() {
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } })
}
