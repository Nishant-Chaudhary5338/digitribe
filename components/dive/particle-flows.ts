/** A flow field: the drift velocity of a particle at (x, y) at time t. */
type Flow = (x: number, y: number, t: number) => [number, number]

/**
 * Per stage, one flow per phase. A pinned stage changes its current each time the water changes shade; the others keep one gentle flow.
 */
export const FLOWS: Record<string, Flow[]> = {
  // Build: motes rising slowly, then a calm current drifting right
  build: [
    (_x, y, t) => [Math.sin(t * 0.4 + y) * 0.0012, 0.006],
    (x, _y, t) => [0.009, Math.sin(x * 0.5 + t * 0.6) * 0.0025],
  ],
  grow: [(_x, y, t) => [Math.sin(t * 0.3 + y) * 0.0015, 0.006]],
  ai: [(x, _y, t) => [Math.sin(t * 0.6 + x) * 0.002, 0.004]],
}
