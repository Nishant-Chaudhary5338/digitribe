export const MOODS = [
  'happy',
  'curious',
  'thinking',
  'excited',
  'shy',
  'sleepy',
  'confused',
  'proud',
] as const

export type Mood = (typeof MOODS)[number]

export type Intent =
  | 'pricing'
  | 'booking'
  | 'work'
  | 'ai'
  | 'greeting'
  | 'joke'
  | 'thanks'
  | 'sleepy'
  | 'easter'
  | 'unknown'

/** Intents that have a small prop (calculator, calendar, work card...) Digi can hold up. */
export type PropKind = 'pricing' | 'booking' | 'work' | 'ai' | 'joke'

export type SeasonKey = 'everyday' | 'christmas' | 'newyear' | 'diwali' | 'holi' | 'night'

export type Outfit = 'feather' | 'scarf' | 'party' | 'festive' | 'colour' | 'cap'

export interface SeasonConfig {
  name: string
  outfit: Outfit
  symbol: string
  color: string
  greeting: string
  reaction: string
  mood: Mood
}

export interface BrainResult {
  intent: Intent
  mood: Mood
  /** Approved local answer, or null when the request belongs to the AI chat. */
  reply: string | null
  /** True when the answer should be followed by the booking card. */
  showBookingCard: boolean
}

/** Logo violet, used for Digi's accents and the launcher. */
export const DIGI_ACCENT = '#E8452A'
