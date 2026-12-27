// Server-side Cloudflare Turnstile check for the public form endpoints.
//
// Configured by three Worker variables:
//   TURNSTILE_SECRET     widget secret (a Worker secret, never in the repo)
//   TURNSTILE_HOSTNAMES  comma-separated hostnames the widget may be solved on,
//                        e.g. "arcvel.tech,www.arcvel.tech" (never localhost in production)
// and NEXT_PUBLIC_TURNSTILE_SITE_KEY at build time, which renders the widget.
//
// Production requires the widget and a server-side verification secret.
// Local development can omit both when no widget is configured.

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

export const TURNSTILE_ERROR = 'We couldn’t verify your browser. Please complete the check above the button and try again.'

export async function verifyTurnstile(token: string, action: string, ip: string): Promise<boolean> {
  // Read per request: on Workers, env vars are bound when the request arrives.
  const secret = process.env.TURNSTILE_SECRET
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || process.env.TURNSTILE_SITE_KEY
  if (!secret) return !siteKey

  const rawHostnames = process.env.TURNSTILE_HOSTNAMES ?? 'arcvel.tech,www.arcvel.tech'
  const hostnames = new Set(rawHostnames.split(',').map(h => h.trim()).filter(Boolean))
  if (!token || token.length > 2048 || hostnames.size === 0) return false

  try {
    const res = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, ...(ip !== 'unknown' ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) throw new Error(`siteverify ${res.status}`)
    const result = (await res.json()) as { success?: boolean; action?: string; hostname?: string; 'error-codes'?: string[] }
    if (result.success === true && result.action === action && hostnames.has(result.hostname ?? '')) return true
    console.warn('Turnstile rejected', { action, got: result.action, hostname: result.hostname, errors: result['error-codes'] })
    return false
  } catch (err) {
    console.error('Turnstile siteverify failed', err)
    return false
  }
}
