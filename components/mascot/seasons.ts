import type { SeasonConfig, SeasonKey } from './digi.types'

export const SEASONS: Record<SeasonKey, SeasonConfig> = {
  everyday: {
    name: 'Everyday',
    outfit: 'feather',
    symbol: '○',
    color: '#fff',
    greeting: 'Hello, curious human. What shall we make better?',
    reaction: 'A tiny ripple. A fresh possibility.',
    mood: 'happy',
  },
  christmas: {
    name: 'Christmas',
    outfit: 'scarf',
    symbol: '❄',
    color: '#fff',
    greeting: 'A little festive cheer, and a very warm hello.',
    reaction: 'One snowflake, carefully caught. For you.',
    mood: 'excited',
  },
  newyear: {
    name: 'New Year',
    outfit: 'party',
    symbol: '✧',
    color: '#ffe39b',
    greeting: 'New year, fresh ideas. What’s yours?',
    reaction: 'Here’s to the next good thing you make.',
    mood: 'proud',
  },
  diwali: {
    name: 'Diwali',
    outfit: 'festive',
    symbol: '✧',
    color: '#a65e18',
    greeting: 'Wishing you a bright Diwali. Come sit in the glow.',
    reaction: 'A little light for a big new beginning.',
    mood: 'happy',
  },
  holi: {
    name: 'Holi',
    outfit: 'colour',
    symbol: '●',
    color: '#ae4690',
    greeting: 'Happy Holi. There’s a little colour for everyone.',
    reaction: 'A tiny colour cloud. Your screen is safe.',
    mood: 'excited',
  },
  night: {
    name: 'Late night',
    outfit: 'cap',
    symbol: '✦',
    color: '#c6e4ef',
    greeting: 'Still up? I’m excellent company after dark.',
    reaction: 'A quiet star for your late-night idea.',
    mood: 'sleepy',
  },
}

/** Movable festival dates (MM-DD), reviewed per year. Only 2026 is supplied; other years fall back. */
const FESTIVAL_DATES: Partial<Record<number, Partial<Record<SeasonKey, string[]>>>> = {
  2026: { diwali: ['11-08'], holi: ['03-04'] },
}

/** Picks the season from the visitor's local date and time. */
export function selectSeason(date: Date = new Date()): SeasonKey {
  const month = date.getMonth() + 1
  const day = date.getDate()
  const key = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  const festivals = FESTIVAL_DATES[date.getFullYear()] ?? {}
  for (const [name, days] of Object.entries(festivals)) {
    if (days?.includes(key)) return name as SeasonKey
  }
  if (month === 12 && day >= 20 && day <= 26) return 'christmas'
  if ((month === 12 && day >= 31) || (month === 1 && day <= 3)) return 'newyear'
  if (date.getHours() >= 22 || date.getHours() < 5) return 'night'
  return 'everyday'
}
