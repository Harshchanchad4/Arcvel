// Abuse protection shared by the public form endpoints (contact, careers).

// Server-side rate limit: at most `max` submissions per IP in `windowMs`.
// In-memory, so it resets on redeploy/cold start and is per-instance (fine for
// low-traffic forms). For a hard guarantee across serverless instances, swap
// `hits` for a shared store like Upstash Redis.
export function createRateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>()
  return function isRateLimited(ip: string): boolean {
    const now = Date.now()
    const recent = (hits.get(ip) || []).filter(t => now - t < windowMs)
    if (recent.length >= max) {
      hits.set(ip, recent)
      return true
    }
    recent.push(now)
    hits.set(ip, recent)
    // Opportunistic cleanup so the map can't grow unbounded across many IPs.
    if (hits.size > 5000) {
      for (const [k, v] of hits) if (v.every(t => now - t >= windowMs)) hits.delete(k)
    }
    return false
  }
}

// Cloudflare sets cf-connecting-ip itself and overwrites any client-sent value,
// so it can't be spoofed. x-forwarded-for is client-controlled (Cloudflare only
// appends to it), so it's a fallback for local dev only.
export function clientIp(request: Request): string {
  const cf = request.headers.get('cf-connecting-ip')
  if (cf) return cf.trim()
  const fwd = request.headers.get('x-forwarded-for')
  if (fwd) return fwd.split(',').pop()!.trim()
  return request.headers.get('x-real-ip') || 'unknown'
}

// Honeypot: real users never see or fill the `_gotcha` field. Autofill can
// still copy a real value (e.g. the visitor's email) into it, so a value that
// matches another submitted field is treated as autofill, not a bot.
export function isHoneypotHit(gotcha: string, otherValues: string[]): boolean {
  return !!gotcha && !otherValues.some(v => v.trim() === gotcha)
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
