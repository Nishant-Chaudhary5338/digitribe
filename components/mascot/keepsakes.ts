import { z } from 'zod'

const STORAGE_KEY = 'digi-keepsakes-v1'
const MAX_KEEPSAKES = 7

const storedSchema = z.object({
  version: z.literal(1),
  days: z.array(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
})

export interface KeepsakeState {
  days: string[]
  /** False when localStorage is unavailable, so keepsakes last for this visit only. */
  persistent: boolean
}

export function localDay(date: Date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${String(date.getDate()).padStart(2, '0')}`
}

/** Only date strings are stored, never conversation text. */
export function loadKeepsakes(): KeepsakeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { days: [], persistent: true }
    const parsed = storedSchema.safeParse(JSON.parse(raw))
    const days = parsed.success ? [...new Set(parsed.data.days)].slice(-MAX_KEEPSAKES) : []
    return { days, persistent: true }
  } catch {
    return { days: [], persistent: false }
  }
}

export function saveKeepsakes(state: KeepsakeState): KeepsakeState {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, days: state.days }))
    return state
  } catch {
    return { ...state, persistent: false }
  }
}

export function clearKeepsakes(): KeepsakeState {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return { days: [], persistent: true }
  } catch {
    return { days: [], persistent: false }
  }
}

export function addKeepsake(state: KeepsakeState, day: string): KeepsakeState {
  if (state.days.includes(day)) return state
  return saveKeepsakes({ ...state, days: [...state.days, day].slice(-MAX_KEEPSAKES) })
}
