import { describe, expect, it } from 'vitest'
import { services } from '@/lib/data/services'
import { classify, detectTopic } from './brain'

describe('classify', () => {
  it('answers pricing locally with prices taken from the services data', () => {
    const result = classify('How does pricing work?')
    const landing = services.find((s) => s.slug === 'landing-page-sprint')
    expect(result.intent).toBe('pricing')
    expect(result.reply).toContain(`$${landing?.startingPriceUsd.toLocaleString('en-US')}`)
  })

  it('answers the free audit with the booking card', () => {
    const result = classify('Book a free audit')
    expect(result.intent).toBe('booking')
    expect(result.showBookingCard).toBe(true)
  })

  it('handles small talk locally', () => {
    expect(classify('Hello').intent).toBe('greeting')
    expect(classify('thanks').intent).toBe('thanks')
    expect(classify('hoot hoot').intent).toBe('easter')
  })

  it('hands specific, mixed or qualified requests to the AI chat', () => {
    expect(classify('Can you review my checkout funnel?').reply).toBeNull()
    expect(classify('pricing and booking').reply).toBeNull()
    expect(classify('book a call tomorrow at 3').reply).toBeNull()
    expect(classify('I am frustrated with my site').reply).toBeNull()
  })

  it('never states a figure that is not in the data', () => {
    const prices = classify('what is the pricing').reply?.match(/\$\d[\d,]*\d/g) ?? []
    const known = new Set(services.map((s) => `$${s.startingPriceUsd.toLocaleString('en-US')}`))
    for (const price of prices) expect(known.has(price)).toBe(true)
  })
})

describe('detectTopic', () => {
  it('finds a topic even in a long question for the AI', () => {
    expect(detectTopic('Can you review my checkout pricing for ads?')).toBe('pricing')
    expect(detectTopic('zzz')).toBeNull()
  })
})
