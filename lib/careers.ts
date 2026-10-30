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

function isoDate(v: unknown): string | undefined {
  if (typeof v !== 'string') return undefined
  const s = v.trim()
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s
  const t = Date.parse(s)
  if (Number.isNaN(t)) return undefined
  return new Date(t).toISOString().slice(0, 10)
}

function parseOpening(v: unknown): CareerOpening | undefined {
  if (!v || typeof v !== 'object') return undefined
  const r = v as Record<string, unknown>
  const posted = isoDate(r.posted)
  if (!posted) return undefined
  if (!(['slug', 'role', 'team', 'type', 'location', 'experience', 'summary'] as const).every(k => isText(r[k]))) return undefined
  if (!/^[a-z0-9-]+$/.test((r.slug as string).trim())) return undefined
  if (!(['stack', 'responsibilities', 'requirements', 'niceToHave'] as const).every(k => isList(r[k]))) return undefined
  return {
    slug: (r.slug as string).trim(),
    role: (r.role as string).trim(),
    team: (r.team as string).trim(),
    type: (r.type as string).trim(),
    location: (r.location as string).trim(),
    experience: (r.experience as string).trim(),
    posted,
    summary: (r.summary as string).trim(),
    stack: r.stack as string[],
    responsibilities: r.responsibilities as string[],
    requirements: r.requirements as string[],
    niceToHave: r.niceToHave as string[],
  }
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
  // Cache this request as build-time data so pages and /sitemap.xml can be
  // prerendered. The unique query keeps each deployment from reusing the
  // previous build's sheet response.
  const res = await fetch(`${url}?action=roles&t=${Date.now()}`, { cache: 'force-cache', signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS) })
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
  const roles = (data.roles as unknown[]).map(parseOpening).filter((role): role is CareerOpening => Boolean(role))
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
