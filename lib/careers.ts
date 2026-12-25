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

// Keeps local development and preview environments useful when the private
// careers sheet webhook is not available. Production still uses the sheet
// whenever CAREERS_SHEET_WEBHOOK_URL is configured.
const FALLBACK_OPENINGS: CareerOpening[] = [
  { slug: 'senior-software-engineer', role: 'Senior Software Engineer', team: 'Engineering', type: 'Full-time', location: 'Remote', experience: '5+ years', posted: '2026-10-27', summary: 'Lead the design and delivery of production systems for ambitious clients—owning architecture, code quality, and outcomes from the first conversation to launch.', stack: ['TypeScript', 'React', 'Node.js', 'Cloud infrastructure'], responsibilities: ['Own architecture and technical delivery from discovery through launch.', 'Set a high bar for code quality, testing, and engineering practice.', 'Work directly with clients and mentor other engineers.'], requirements: ['5+ years building production software.', 'Strong TypeScript and backend experience.', 'Clear written communication and ownership mindset.'], niceToHave: ['AI or commerce product experience.', 'Experience leading client-facing engineering work.'] },
  { slug: 'software-engineer', role: 'Software Engineer', team: 'Engineering', type: 'Full-time', location: 'Remote (Bengaluru, India)', experience: '2+ years', posted: '2026-10-27', summary: 'Ship high-quality product features across the stack alongside senior engineers—with real ownership from week one and a clear path to growing your scope.', stack: ['TypeScript', 'React', 'Next.js', 'Node.js'], responsibilities: ['Build and ship product features across the stack.', 'Collaborate with senior engineers through reviews and pairing.', 'Write tested, maintainable code that solves real user problems.'], requirements: ['2+ years of professional software experience.', 'Comfort with modern JavaScript and React.', 'Curiosity, reliability, and strong communication.'], niceToHave: ['Next.js or Node.js experience.', 'Interest in AI-enabled products.'] },
  { slug: 'growth-business-development-partner', role: 'Growth & Business Development Partner', team: 'Growth', type: 'Part-time / Contract', location: 'Remote (USA / Canada)', experience: '1–3 years', posted: '2026-10-27', summary: 'Help Arcvel grow its client base by identifying potential businesses, generating qualified leads, building relationships with decision-makers, and creating opportunities for AI solutions and custom software engineering projects.', stack: ['LinkedIn', 'Apollo.io', 'B2B Lead Generation', 'CRM'], responsibilities: ['Research and qualify D2C, commerce, and growing technology businesses.', 'Run personalized outreach and build relationships with decision-makers.', 'Create warm introductions and help move opportunities toward paid projects.'], requirements: ['Strong communication and relationship-building skills.', 'Experience with B2B sales, lead generation, or outbound prospecting.', 'Self-motivated and comfortable working independently.'], niceToHave: ['Software or AI services sales experience.', 'Experience with Sales Navigator, Apollo, or CRM tools.'] },
  { slug: 'customer-success-manager', role: 'Customer Success Manager', team: 'AI & Client Delivery', type: 'Full-time', location: 'Remote', experience: '3+ years', posted: '2026-10-27', summary: 'Own client relationships and drive successful delivery and adoption of AI-powered software solutions. Act as the bridge between clients and internal teams.', stack: ['Client delivery', 'AI products', 'Account management', 'Project planning'], responsibilities: ['Own client communication, delivery health, and adoption outcomes.', 'Translate business goals into clear plans for internal teams.', 'Build long-term relationships and identify opportunities to create more value.'], requirements: ['3+ years in customer success, delivery, or account management.', 'Strong communication and project coordination skills.', 'Comfort working with technical teams and business stakeholders.'], niceToHave: ['Experience with AI or software products.', 'B2B client delivery experience.'] },
  { slug: 'ai-engineer-commerce', role: 'AI Engineer', team: 'AI & Commerce Engineering', type: 'Full-time', location: 'Remote', experience: '3–5 years', posted: '2026-10-27', summary: 'Design, develop, and deploy production-grade AI solutions for e-commerce, quick-commerce, D2C, and retail technology companies.', stack: ['Python', 'LLMs', 'RAG', 'Agentic workflows'], responsibilities: ['Design and deploy AI systems that improve customer and business outcomes.', 'Build reliable integrations, evaluation workflows, and production services.', 'Own work from requirements and architecture through impact measurement.'], requirements: ['3–5 years of software or ML engineering experience.', 'Production experience with Python and modern AI systems.', 'Strong engineering fundamentals and end-to-end ownership.'], niceToHave: ['Commerce or retail technology experience.', 'Experience with OpenAI, Anthropic, or open-source models.'] },
]

async function loadOpenings(): Promise<CareerOpening[]> {
  const url = process.env.CAREERS_SHEET_WEBHOOK_URL
  if (!url) {
    console.warn('[careers] CAREERS_SHEET_WEBHOOK_URL not set; using local fallback roles')
    return FALLBACK_OPENINGS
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
