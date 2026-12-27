// Abuse protection shared by the public form endpoints (contact, careers).

// Server-side rate limit: at most `max` submissions per IP in `windowMs`.
// In-memory, so it resets on redeploy/cold start and is per-instance (fine for
// low-traffic forms). For a hard guarantee across serverless instances, swap
// `hits` for a shared store like Upstash Redis.
export function createRateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>()
  const maxTrackedClients = 5000
  let nextCleanup = 0

  return function isRateLimited(ip: string): boolean {
    const now = Date.now()
    if (now >= nextCleanup) {
      for (const [key, times] of hits) {
        if (times.every(time => now - time >= windowMs)) hits.delete(key)
      }
      nextCleanup = now + 60_000
    }

    const previous = hits.get(ip)
    if (!previous && hits.size >= maxTrackedClients) return true
    const recent = (previous ?? []).filter(time => now - time < windowMs)
    if (recent.length >= max) return true
    recent.push(now)
    hits.set(ip, recent)
    return false
  }
}

// The production server is a Cloudflare Worker. Use the address supplied by
// Cloudflare and keep development requests in a separate local bucket.
export function clientIp(request: Request): string {
  return request.headers.get('cf-connecting-ip')?.trim() || 'unknown'
}

// Enforce the limit on the actual stream as well as the declared length.
// A null result means the payload was too large.
export async function readFormBody(request: Request, maxBytes: number): Promise<ArrayBuffer | null> {
  if (Number(request.headers.get('content-length')) > maxBytes) {
    await request.body?.cancel().catch(() => {})
    return null
  }
  if (!request.body) return new ArrayBuffer(0)

  let bytes = 0
  const tooLarge = new Error('Form body too large')
  const limited = request.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      bytes += chunk.byteLength
      if (bytes > maxBytes) throw tooLarge
      controller.enqueue(chunk)
    },
  }))

  try {
    return await new Response(limited).arrayBuffer()
  } catch (error) {
    if (error === tooLarge) return null
    throw error
  }
}

// Honeypot: real users never see or fill the `_gotcha` field. Autofill can
// still copy a real value (e.g. the visitor's email) into it, so a value that
// matches another submitted field is treated as autofill, not a bot.
export function isHoneypotHit(gotcha: string, otherValues: string[]): boolean {
  return !!gotcha && !otherValues.some(v => v.trim() === gotcha)
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
