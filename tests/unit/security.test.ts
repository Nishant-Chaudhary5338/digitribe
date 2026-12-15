import { describe, it, expect, beforeEach, vi } from 'vitest'
vi.mock('@/lib/kv/store', () => import('./kv-memory'))
import { escapeHtml, cleanHeader } from '@/lib/security/escape'
import { clientIp, rateLimit } from '@/lib/security/rate-limit'

describe('escapeHtml', () => {
  it('neutralises markup and links an attacker could inject into team emails', () => {
    const out = escapeHtml('<a href="https://evil.test">Click</a> & "quotes"')
    expect(out).not.toContain('<a')
    expect(out).toBe(
      '&lt;a href=&quot;https://evil.test&quot;&gt;Click&lt;/a&gt; &amp; &quot;quotes&quot;'
    )
  })
  it('handles missing values', () => {
    expect(escapeHtml(undefined)).toBe('')
  })
})

describe('cleanHeader', () => {
  it('flattens new lines so a subject cannot carry extra headers', () => {
    expect(cleanHeader('Hi\r\nBcc: victim@test')).toBe('Hi Bcc: victim@test')
  })
  it('caps the length', () => {
    expect(cleanHeader('x'.repeat(500), 50)).toHaveLength(50)
  })
})

describe('clientIp', () => {
  const h = (m: Record<string, string>) => ({ get: (k: string) => m[k] ?? null })
  it('prefers the edge-set real IP', () => {
    expect(clientIp(h({ 'x-real-ip': '1.2.3.4', 'x-forwarded-for': '9.9.9.9' }))).toBe('1.2.3.4')
  })
  it('uses only the first forwarded address', () => {
    expect(clientIp(h({ 'x-forwarded-for': '5.6.7.8, 10.0.0.1' }))).toBe('5.6.7.8')
  })
})

describe('rateLimit', () => {
  beforeEach(() => vi.useRealTimers())
  it('allows up to the limit, then blocks within the same window', async () => {
    const key = `test:${Math.random()}`
    const results = []
    for (let i = 0; i < 4; i++) results.push((await rateLimit(key, 3, 60)).allowed)
    expect(results).toEqual([true, true, true, false])
  })
})
