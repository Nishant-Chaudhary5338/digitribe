import { kv } from '@/lib/kv/store'

type HeaderSource = { get(name: string): string | null }

/**
 * Client IP as seen by Vercel's edge. Vercel overwrites x-real-ip and
 * x-forwarded-for, so the first entry is the real client, not a spoofed value.
 */
export function clientIp(headers: HeaderSource): string {
  const real = headers.get('x-real-ip')
  if (real) return real.trim()
  const fwd = headers.get('x-forwarded-for')
  return fwd?.split(',')[0]?.trim() || 'unknown'
}

export type RateLimitResult = { allowed: boolean; count: number }

/** Fixed-window counter: at most `limit` hits per `windowSec` for this key. */
export async function rateLimit(
  key: string,
  limit: number,
  windowSec: number
): Promise<RateLimitResult> {
  const bucket = Math.floor(Date.now() / (windowSec * 1000))
  const k = `rl:${key}:${bucket}`
  const count = await kv.incr(k)
  if (count === 1) await kv.expire(k, windowSec)
  return { allowed: count <= limit, count }
}

/** Every limit must pass; stops counting at the first one that fails. */
export async function rateLimitAll(
  rules: { key: string; limit: number; windowSec: number }[]
): Promise<boolean> {
  for (const r of rules) {
    const res = await rateLimit(r.key, r.limit, r.windowSec)
    if (!res.allowed) return false
  }
  return true
}
