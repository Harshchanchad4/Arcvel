// Job application handler. Works like the contact form (app/api/contact), but
// posts to its own Google Apps Script web app (docs/careers-sheet-webhook.gs),
// bound to a separate "arcvel Careers" spreadsheet so applications never mix
// with client leads. The script saves the CV to a Google Drive folder, appends
// a row to the "Applications" tab (no alert email unless NOTIFY_TO is set there).
//
// The form is multipart (it carries a file). The applicant gets an answer as
// soon as the input is validated; the upload to Apps Script runs afterwards via
// `after()` (Cloudflare's waitUntil, up to 30s), so they never wait on it.
import { Buffer } from 'node:buffer'
import { after } from 'next/server'
import { EMAIL_RE, clientIp, createRateLimiter, isHoneypotHit } from '@/lib/form-guard'
import { CV_MAX_MB } from '@/lib/careers-config'
import { backupLead, clearLeadBackup } from '@/lib/lead-backup'
import { TURNSTILE_ERROR, verifyTurnstile } from '@/lib/turnstile'

export const dynamic = 'force-dynamic'

// Read per request, not at module load: on Cloudflare Workers, env vars are
// bound to process.env when the request arrives.
const sheetConfig = () => ({
  url: process.env.CAREERS_SHEET_WEBHOOK_URL || '',
  token: process.env.CAREERS_SHEET_WEBHOOK_TOKEN || '',
})

const isRateLimited = createRateLimiter(5, 30 * 60 * 1000) // 5 per IP per 30 minutes

const CV_MAX_BYTES = CV_MAX_MB * 1024 * 1024
const CV_TYPES: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

type Application = {
  role: string
  name: string
  email: string
  phone: string
  location: string
  linkedin: string
  portfolio: string
  experience: string
  notice: string
  note: string
  referral: string
}

type Cv = { name: string; type: string; data: string }

// Apps Script uploads are slower than a plain row append (Drive write + email
// with attachment), so this uses fewer, longer attempts than the contact form:
// 2 × 12s attempts + 3s of backoff = 27s, inside the 30s waitUntil budget.
const RETRY_DELAYS_MS = [0, 3000]

async function sendToSheet(app: Application, cv: Cv, backupKey: string | null): Promise<void> {
  for (const delay of RETRY_DELAYS_MS) {
    if (delay) await new Promise(r => setTimeout(r, delay))
    if (await postToSheet(app, cv)) return clearLeadBackup(backupKey)
  }
  // The applicant has already been told it was sent. The copy in LEADS
  // (lib/lead-backup.ts) keeps the CV too; the CV is too big to log, so the log
  // holds everything else, in case that write failed as well.
  console.error('APPLICATION NOT SAVED — recover from LEADS KV or this log', backupKey, JSON.stringify({ ...app, cv: cv.name }))
}

async function postToSheet(app: Application, cv: Cv): Promise<boolean> {
  const { url, token } = sheetConfig()
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...app, cv, token }),
      signal: AbortSignal.timeout(12000),
    })
    const out = await res.json().catch(() => ({}))
    if (!res.ok || out.ok !== true) {
      console.error('Sheet webhook error (application)', res.status, out)
      return false
    }
    if (out.mailed === false) console.warn('Application saved but alert email was not sent')
    return true
  } catch (err) {
    console.error('Sheet request failed (application)', err)
    return false
  }
}

export async function POST(request: Request) {
  if (!sheetConfig().url) {
    return Response.json({ error: 'Could not send your application. Please email it to business@arcvel.tech.' }, { status: 500 })
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const get = (k: string, max = 300) => {
    const v = form.get(k)
    return typeof v === 'string' ? v.trim().slice(0, max) : ''
  }

  const app: Application = {
    role: get('role'),
    name: get('name'),
    email: get('email'),
    phone: get('phone'),
    location: get('location'),
    linkedin: get('linkedin'),
    portfolio: get('portfolio'),
    experience: get('experience'),
    notice: get('notice'),
    note: get('note', 3000),
    referral: get('referral'),
  }

  if (isHoneypotHit(get('_gotcha'), Object.values(app))) {
    console.warn('Careers form: submission dropped by honeypot')
    return Response.json({ ok: true })
  }

  const ip = clientIp(request)
  if (isRateLimited(ip)) {
    return Response.json({ error: 'Too many applications from this connection. Please try again later.' }, { status: 429 })
  }

  // Open roles come from the Roles sheet at build time, so the Worker doesn't
  // hold the list; any short role name is accepted and recorded as sent.
  if (!app.role || app.role.length > 120) {
    return Response.json({ error: 'Please choose the role you are applying for.' }, { status: 400 })
  }
  if (!app.name || !app.email || !app.note) {
    return Response.json({ error: 'Name, email, and a short note are required.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(app.email)) {
    return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  const file = form.get('cv')
  if (!(file instanceof File) || file.size === 0) {
    return Response.json({ error: 'Please attach your CV.' }, { status: 400 })
  }
  const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
  if (!CV_TYPES[ext]) {
    return Response.json({ error: 'Your CV must be a PDF or Word document.' }, { status: 400 })
  }
  if (file.size > CV_MAX_BYTES) {
    return Response.json({ error: `Your CV must be ${CV_MAX_MB} MB or smaller.` }, { status: 400 })
  }

  if (!(await verifyTurnstile(get('cf-turnstile-response', 2048), 'application', ip))) {
    return Response.json({ error: TURNSTILE_ERROR }, { status: 403 })
  }

  // Read the file before responding: the request body isn't available after.
  const cv: Cv = {
    // Keep the extension but drop anything path-like from the visitor's filename.
    name: `${app.name.replace(/[^\w\- ]+/g, '').trim() || 'Applicant'} - ${app.role} - CV.${ext}`,
    type: CV_TYPES[ext],
    // Buffer's base64 encoder is native, so even a 5 MB CV stays well inside
    // the Workers CPU budget (a JS btoa loop over the bytes would not).
    data: Buffer.from(await file.arrayBuffer()).toString('base64'),
  }

  // Saved before replying, so the application (CV included) survives even if
  // the sheet never gets it.
  const backupKey = await backupLead('application', { ...app, cv })
  after(() => sendToSheet(app, cv, backupKey))
  return Response.json({ ok: true })
}

// Warm-up ping, sent when the visitor starts filling in the form.
export function GET() {
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } })
}
