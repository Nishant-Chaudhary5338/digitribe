/**
 * Severity ↔ token map, shared across the store UI. Severity is NEVER color-only
 * (doc 03 §2.3 / 06 §5): every chip pairs color with an icon + a word.
 */
export type Severity = 'good' | 'partial' | 'fix'

export interface SeverityStyle {
  severity: Severity
  /** CSS var for color */
  color: string
  /** uppercase word shown in the chip */
  word: string
}

const STYLES: Record<Severity, SeverityStyle> = {
  good: { severity: 'good', color: 'var(--color-success)', word: 'good' },
  partial: { severity: 'partial', color: 'var(--color-warning)', word: 'partial' },
  fix: { severity: 'fix', color: 'var(--color-error)', word: 'fix' },
}

/** Normalize the many status strings products emit into the 3 canonical severities. */
export function toSeverity(status?: string): Severity {
  const s = (status ?? '').toLowerCase()
  if (['good', 'strong', 'pass', 'ok', 'a', 'b'].includes(s)) return 'good'
  if (['partial', 'okay', 'warn', 'warning', 'c'].includes(s)) return 'partial'
  if (['missing', 'weak', 'fix', 'fail', 'critical', 'high', 'd', 'f'].includes(s)) return 'fix'
  return 'partial'
}

export function severityStyle(status?: string): SeverityStyle {
  return STYLES[toSeverity(status)]
}

/** A 0–100 score → severity (A/B good, C partial, D/F fix). */
export function scoreSeverity(score: number): Severity {
  if (score >= 75) return 'good'
  if (score >= 60) return 'partial'
  return 'fix'
}

/** A 0–100 score → letter grade. */
export function scoreGrade(score: number): string {
  if (score >= 90) return 'A'
  if (score >= 80) return 'B+'
  if (score >= 75) return 'B'
  if (score >= 70) return 'B-'
  if (score >= 65) return 'C+'
  if (score >= 60) return 'C'
  if (score >= 40) return 'D'
  return 'F'
}
