/** Each Dive stage holds its text still while the scroll walks through three phases. */

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** Each phase holds for most of its share of the scroll, then blends into the next over this width. */
const BLEND = 0.2

/** Weights of the n phases at stage progress sp; they always sum to 1. */
export function phaseWeights(sp: number, n: number): number[] {
  const w = Array.from({ length: n }, () => 0)
  w[0] = 1
  for (let i = 1; i < n; i++) {
    const edge = i / n
    const t = smooth(edge - BLEND / 2, edge + BLEND / 2, sp)
    w[i - 1] = w[i - 1]! - t
    w[i] = t
  }
  return w
}

/** Scroll positions (0 to 1 of a stage's run) where each shade holds: [start, end] per phase. */
export function phaseHolds(n: number): [number, number][] {
  return Array.from({ length: n }, (_, i) => [
    i === 0 ? 0 : i / n + BLEND / 2,
    i === n - 1 ? 1 : (i + 1) / n - BLEND / 2,
  ])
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
