import { describe, expect, it } from 'vitest'
import { selectSeason } from './seasons'

describe('selectSeason', () => {
  it('uses the visitor-local date for Christmas', () => {
    expect(selectSeason(new Date(2026, 11, 24, 12))).toBe('christmas')
  })

  it('covers the New Year boundary across years', () => {
    expect(selectSeason(new Date(2026, 11, 31, 12))).toBe('newyear')
    expect(selectSeason(new Date(2027, 0, 3, 12))).toBe('newyear')
    expect(selectSeason(new Date(2027, 0, 4, 12))).toBe('everyday')
  })

  it('gives reviewed festival dates priority over the night mode', () => {
    expect(selectSeason(new Date(2026, 10, 8, 23))).toBe('diwali')
    expect(selectSeason(new Date(2026, 2, 4, 12))).toBe('holi')
  })

  it('switches to late night between 22:00 and 04:59', () => {
    expect(selectSeason(new Date(2026, 5, 10, 22))).toBe('night')
    expect(selectSeason(new Date(2026, 5, 10, 4, 59))).toBe('night')
    expect(selectSeason(new Date(2026, 5, 10, 5))).toBe('everyday')
  })
})
