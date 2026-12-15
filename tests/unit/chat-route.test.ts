import { describe, it, expect, vi } from 'vitest'
vi.mock('@/lib/kv/store', () => import('./kv-memory'))
import type { NextRequest } from 'next/server'

// The model must never be called for rejected requests.
const { streamText } = vi.hoisted(() => ({ streamText: vi.fn() }))
vi.mock('ai', async (orig) => ({ ...(await orig<typeof import('ai')>()), streamText }))

import { POST } from '@/app/api/chat/route'

let ipSeq = 0
const req = (body: unknown, ip = `10.0.0.${++ipSeq}`): NextRequest =>
  ({
    headers: { get: (k: string) => (k === 'x-real-ip' ? ip : null) },
    text: async () => (typeof body === 'string' ? body : JSON.stringify(body)),
  }) as unknown as NextRequest

const msg = (text: string) => ({ id: 'm1', role: 'user', parts: [{ type: 'text', text }] })

describe('POST /api/chat guards', () => {
  it('rejects malformed bodies with 400', async () => {
    const res = await POST(req({ messages: 'nope' }))
    expect(res.status).toBe(400)
    expect(streamText).not.toHaveBeenCalled()
  })

  it('rejects an over-long user message with 413', async () => {
    const res = await POST(req({ id: 's', messages: [msg('x'.repeat(2_001))] }))
    expect(res.status).toBe(413)
    expect(streamText).not.toHaveBeenCalled()
  })

  it('rejects too many messages', async () => {
    const res = await POST(req({ id: 's', messages: Array.from({ length: 31 }, () => msg('hi')) }))
    expect(res.status).toBe(400)
  })

  it('rate-limits one IP after 10 requests a minute', async () => {
    const statuses = []
    for (let i = 0; i < 11; i++)
      statuses.push((await POST(req({ messages: 'bad' }, '10.9.9.9'))).status)
    expect(statuses.slice(0, 10).every((s) => s === 400)).toBe(true)
    expect(statuses[10]).toBe(429)
    expect(streamText).not.toHaveBeenCalled()
  })
})
