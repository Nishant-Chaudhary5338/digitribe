/** Each Dive stage holds its text still while the scroll walks through three phases. */

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** Where, in a stage's own scroll (0 to 1), each phase holds and each blend happens. */
export const PHASE_AT = { hold1: 0.22, mid1: 0.42, mid2: 0.58, hold3: 0.78 } as const

/** Weights of the three phases at stage progress sp; they always sum to 1. */
export function phaseWeights(sp: number): [number, number, number] {
  const a = smooth(PHASE_AT.hold1, PHASE_AT.mid1, sp)
  const b = smooth(PHASE_AT.mid2, PHASE_AT.hold3, sp)
  return [1 - a, a - b, b]
}

/** How far through its pinned scroll a stage is, 0 at its top reaching the top of the screen. */
export function stageProgress(el: HTMLElement) {
  const r = el.getBoundingClientRect()
  return clamp(-r.top / Math.max(1, r.height - innerHeight))
}

/** The stage that owns the screen now (-1 while the hero is still in charge), and its progress. */
export function activeStage(stages: HTMLElement[]) {
  for (let i = stages.length - 1; i >= 0; i--) {
    if (stages[i]!.getBoundingClientRect().top < innerHeight * 0.5)
      return { index: i, sp: stageProgress(stages[i]!) }
  }
  return { index: -1, sp: 0 }
}
