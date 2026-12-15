/** A flow field: the drift velocity of a particle at (x, y) at time t. */
type Flow = (x: number, y: number, t: number) => [number, number]

/**
 * Per stage, one flow per phase. A stage with three phases changes its current each time the
 * water changes shade; the others keep one gentle flow.
 */
export const FLOWS: Record<string, Flow[]> = {
  // Build: bubbles rising, then a current sweeping right, then a slow whirlpool
  build: [
    (_x, y, t) => [Math.sin(t * 0.5 + y) * 0.002, 0.014],
    (x, _y, t) => [0.022, Math.sin(x * 0.6 + t) * 0.006],
    (x, y) => [-y * 0.0045, x * 0.0045],
  ],
  grow: [(_x, y, t) => [Math.sin(t * 0.3 + y) * 0.0015, 0.006]],
  ai: [(x, _y, t) => [Math.sin(t * 0.6 + x) * 0.002, 0.004]],
}
