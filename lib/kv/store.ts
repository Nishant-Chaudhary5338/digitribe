// In dev without KV env vars, operations are no-ops. In production, uses @vercel/kv.
// Mock logs never include values: they can hold visitor details.
import { kv as vercelKv } from '@vercel/kv'

const hasKv = Boolean(process.env['KV_REST_API_URL'])

if (!hasKv && process.env['NODE_ENV'] === 'production') {
  console.error('[KV] KV_REST_API_URL is not set: rate limits and lead storage are disabled')
}

const mockCounters = new Map<string, number>()

export const kv = {
  async set(key: string, value: unknown, opts?: { ex?: number }): Promise<void> {
    if (!hasKv) {
      console.log('[KV mock] set', key)
      return
    }
    await vercelKv.set(key, value, opts as Parameters<typeof vercelKv.set>[2])
  },

  /** Set only if the key does not exist. Returns true when this call created it. */
  async setNx(key: string, value: unknown, ex: number): Promise<boolean> {
    if (!hasKv) {
      if (mockCounters.has(key)) return false
      mockCounters.set(key, 1)
      return true
    }
    const res = await vercelKv.set(key, value, { nx: true, ex })
    return res === 'OK'
  },

  async get<T>(key: string): Promise<T | null> {
    if (!hasKv) return null
    return vercelKv.get<T>(key)
  },

  async incr(key: string): Promise<number> {
    if (!hasKv) {
      const n = (mockCounters.get(key) ?? 0) + 1
      mockCounters.set(key, n)
      return n
    }
    return vercelKv.incr(key)
  },

  async expire(key: string, seconds: number): Promise<void> {
    if (!hasKv) return
    await vercelKv.expire(key, seconds)
  },
}
