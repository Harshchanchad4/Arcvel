// Open roles for the careers pages. They're maintained in the "Roles" tab of
// the arcvel Careers Google Sheet and read through its Apps Script web app
// (docs/careers-sheet-webhook.gs) — at build time only: every careers page is
// prerendered, so a sheet edit goes live when the site is rebuilt (the sheet's
// "arcvel → Publish careers to website" menu triggers that rebuild).
//
// With no URL configured (e.g. local dev without .env.local) the site shows no
// open roles. If a URL is configured but the sheet can't be read, the build
// fails instead, so a Google hiccup never publishes an empty careers page: the
// previous deploy stays live and the next publish retries.
import type { CareerOpening } from '@/lib/site-data'

const isText = (v: unknown): v is string => typeof v === 'string' && v.trim() !== ''
const isList = (v: unknown): v is string[] => Array.isArray(v) && v.every(isText)

function isOpening(v: unknown): v is CareerOpening {
  if (!v || typeof v !== 'object') return false
  const r = v as Record<string, unknown>
  return (['slug', 'role', 'team', 'type', 'location', 'experience', 'posted', 'summary'] as const).every(k => isText(r[k]))
    && /^[a-z0-9-]+$/.test(r.slug as string)
    && (['stack', 'responsibilities', 'requirements', 'niceToHave'] as const).every(k => isList(r[k]))
}

// Apps Script can take 20-30s to answer when it hasn't run for a while (a
// cold start), so the build retries before giving up.
const ATTEMPTS = 3
const ATTEMPT_TIMEOUT_MS = 45000
const RETRY_DELAY_MS = 5000

async function loadOpenings(): Promise<CareerOpening[]> {
  const url = process.env.CAREERS_SHEET_WEBHOOK_URL
  if (!url) {
    console.warn('[careers] CAREERS_SHEET_WEBHOOK_URL not set; showing no open roles')
    return []
  }
  let lastError: unknown
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    if (attempt > 1) await new Promise(r => setTimeout(r, RETRY_DELAY_MS))
    try {
      return await fetchRoles(url)
    } catch (err) {
      lastError = err
      console.warn(`[careers] attempt ${attempt}/${ATTEMPTS} to read the Roles sheet failed: ${err instanceof Error ? err.message : err}`)
    }
  }
  throw new Error(`[careers] could not read the Roles sheet: ${lastError instanceof Error ? lastError.message : lastError}`)
}

async function fetchRoles(url: string): Promise<CareerOpening[]> {
  const res = await fetch(`${url}?action=roles`, { cache: 'force-cache', signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS) })
  const body = await res.text()
  let data
  try {
    data = JSON.parse(body)
  } catch {
    // Apps Script answers with an HTML page when the deployed version has no
    // doGet (the roles feed) or the web app isn't public.
    throw new Error(`not JSON (HTTP ${res.status}) — redeploy docs/careers-sheet-webhook.gs as a new version`)
  }
  if (!res.ok || data?.ok !== true || !Array.isArray(data.roles)) throw new Error(`unexpected response (HTTP ${res.status}): ${JSON.stringify(data).slice(0, 200)}`)
  const roles = (data.roles as unknown[]).filter(isOpening)
  if (roles.length !== data.roles.length) console.warn(`[careers] ignored ${data.roles.length - roles.length} malformed role(s) from the sheet`)
  if (Array.isArray(data.skipped) && data.skipped.length) console.warn('[careers] rows skipped in the sheet:', data.skipped)
  console.log(`[careers] ${roles.length} open role(s) from the Roles sheet`)
  return roles
}

// One fetch per build process, shared by every page that lists roles.
let openings: Promise<CareerOpening[]> | undefined
export function getCareerOpenings(): Promise<CareerOpening[]> {
  return (openings ??= loadOpenings())
}

// Short public reference for a role (e.g. "ARC-4821"), shown on cards and the
// role page. Derived from the slug so it stays the same across rebuilds and
// doesn't change when roles are reordered in the sheet.
export function jobCode(slug: string): string {
  let h = 0
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return `ARC-${1000 + (h % 9000)}`
}
