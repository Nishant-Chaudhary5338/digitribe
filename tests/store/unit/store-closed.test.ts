import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import type { NextRequest } from 'next/server'

const h = vi.hoisted(() => ({
  getProduct: vi.fn(() => ({ slug: 'p', polarProductId: 'pp' })),
  createCheckout: vi.fn(async () => 'https://checkout.test/x'),
  rateLimit: vi.fn(async () => ({ allowed: true, remaining: 19 })),
}))

vi.mock('../../../lib/store/products', () => ({ getProduct: h.getProduct }))
vi.mock('../../../lib/store/polar', () => ({ createCheckout: h.createCheckout }))
vi.mock('../../../lib/store/kv', () => ({ rateLimit: h.rateLimit }))

import { POST as checkout } from '../../../app/api/store/checkout/route'

const req = (body: unknown): NextRequest =>
  ({ headers: { get: () => '1.1.1.1' }, json: async () => body }) as unknown as NextRequest

describe('store closed (STORE_ENABLED unset)', () => {
  let saved: string | undefined
  beforeEach(() => {
    saved = process.env['STORE_ENABLED']
    delete process.env['STORE_ENABLED']
    vi.clearAllMocks()
  })
  afterEach(() => {
    if (saved !== undefined) process.env['STORE_ENABLED'] = saved
  })

  it('refuses checkout with 503 and never creates a Polar checkout', async () => {
    const res = await checkout(req({ slug: 'p' }))
    expect(res.status).toBe(503)
    expect((await res.json()).error.code).toBe('store_closed')
    expect(h.createCheckout).not.toHaveBeenCalled()
  })
})
