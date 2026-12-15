import { afterEach, describe, expect, it, vi } from 'vitest'
import { addKeepsake, loadKeepsakes } from './keepsakes'

function fakeStorage(initial?: string) {
  const data = new Map<string, string>()
  if (initial !== undefined) data.set('digi-keepsakes-v1', initial)
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  }
}

afterEach(() => vi.unstubAllGlobals())

describe('keepsakes', () => {
  it('ignores corrupt stored data and starts fresh', () => {
    vi.stubGlobal('localStorage', fakeStorage('{"version":1,"days":[1,2]}'))
    expect(loadKeepsakes()).toEqual({ days: [], persistent: true })
  })

  it('keeps only the seven most recent days and one per date', () => {
    vi.stubGlobal('localStorage', fakeStorage())
    let state = loadKeepsakes()
    for (let d = 1; d <= 9; d++) state = addKeepsake(state, `2026-12-0${d}`)
    state = addKeepsake(state, '2026-12-09')
    expect(state.days).toHaveLength(7)
    expect(state.days.at(-1)).toBe('2026-12-09')
  })

  it('falls back to this visit only when storage is blocked', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => { throw new Error('blocked') },
    })
    expect(loadKeepsakes().persistent).toBe(false)
  })
})
