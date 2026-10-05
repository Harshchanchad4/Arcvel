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

export const dynamic = 'force-dynamic'

// Read per request, not at module load: on Cloudflare Workers, env vars are
// bound to process.env when the request arrives.
const sheetConfig = () => ({
  url: process.env.SHEET_WEBHOOK_URL || '',
  token: process.env.SHEET_WEBHOOK_TOKEN || '',
})

// --- Abuse protection ---------------------------------------------------------
// Server-side rate limit: at most RATE_MAX submissions per IP in RATE_WINDOW_MS.
// In-memory, so it resets on redeploy/cold start and is per-instance (fine for a
// low-traffic contact form). For a hard guarantee across serverless instances,
// swap `hits` for a shared store like Upstash Redis.
const RATE_MAX = 5
const RATE_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const hits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter(t => now - t < RATE_WINDOW_MS)
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  // Opportunistic cleanup so the map can't grow unbounded across many IPs.
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every(t => now - t >= RATE_WINDOW_MS)) hits.delete(k)
  }
  return false
}

// Cloudflare sets cf-connecting-ip itself and overwrites any client-sent value,
// so it can't be spoofed. x-forwarded-for is client-controlled (Cloudflare only
// appends to it), so it's a fallback for local dev only.
function clientIp(request: Request): string {
  const cf = request.headers.get('cf-connecting-ip')
  if (cf) return cf.trim()
  const fwd = request.headers.get('x-forwarded-for')
  if (fwd) return fwd.split(',').pop()!.trim()
  return request.headers.get('x-real-ip') || 'unknown'
}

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

async function appendToSheet(b: Brief): Promise<void> {
  for (const delay of RETRY_DELAYS_MS) {
    if (delay) await new Promise(r => setTimeout(r, delay))
    if (await postToSheet(b)) return
  }
  // Every attempt failed. The visitor has already been told it was sent, so
  // log the whole brief: this is the only place the lead can be recovered from.
  console.error('LEAD NOT SAVED — recover from this log', JSON.stringify(b))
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
    if (!res.ok || out.ok === false) {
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
  const gotcha = get('_gotcha')
  const autofilled = gotcha && Object.entries(data).some(([k, v]) => k !== '_gotcha' && typeof v === 'string' && v.trim() === gotcha)
  if (gotcha && !autofilled) {
    console.warn('Contact form: submission dropped by honeypot', { email: get('email') ? '[provided]' : '[none]' })
    return Response.json({ ok: true })
  }

  // Rate limit by IP.
  if (isRateLimited(clientIp(request))) {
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
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email)) {
    return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  after(() => appendToSheet(brief))
  return Response.json({ ok: true })
}

// Warm-up ping. The form calls this as soon as a visitor starts filling it in,
// so the Worker is already running by the time they press submit.
export function GET() {
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } })
}
