/** A flow field: the drift velocity of a particle at (x, y) at time t (wide: desktop layout). */
type Flow = (x: number, y: number, t: number, wide: boolean) => [number, number]

/**
 * Per stage, one flow per phase. A pinned stage changes its current each time the water changes shade; the others keep one gentle flow.
 */
export const FLOWS: Record<string, Flow[]> = {
  // Build: motes rising slowly, then a calm current drifting right
  build: [
    (_x, y, t) => [Math.sin(t * 0.4 + y) * 0.0012, 0.006],
    (x, _y, t) => [0.009, Math.sin(x * 0.5 + t * 0.6) * 0.0025],
  ],
  // Grow: the drift is replaced by the traffic river (see traffic-river.ts) while it plays
  grow: [(_x, y, t) => [Math.sin(t * 0.3 + y) * 0.0012, 0.004]],
  // AI: a slow sky drift, then the stars wheel gently
  ai: [(x, _y, t) => [Math.sin(t * 0.6 + x) * 0.0015, 0.003], (x, y) => [-y * 0.0012, x * 0.0012]],
}
