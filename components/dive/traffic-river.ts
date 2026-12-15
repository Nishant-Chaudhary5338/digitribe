/**
 * Grow's traffic as a milky way: a band of light flowing endlessly from lower left to upper
 * right. Each mote keeps its own lane across the band; the band swells as growth comes in.
 */

/** Width of the band (world units) per phase: a slim stream, then an overflowing river. */
export const RIVER_WIDTH = [0.3, 0.52] as const

/** The band's centre line at x, gently meandering over time. */
export function riverY(x: number, t: number, wide: boolean) {
  return wide
    ? 0.27 * x - 0.95 + 0.32 * Math.sin(0.33 * x + t * 0.12)
    : 0.35 * x + 1.9 + 0.25 * Math.sin(0.5 * x + t * 0.12)
}

/** Velocity for a mote at (x, y) in lane `lane` (a unit gaussian), for band width `width`. */
export function riverFlow(
  x: number,
  y: number,
  t: number,
  wide: boolean,
  lane: number,
  width: number
) {
  const c = riverY(x, t, wide)
  const slope = (riverY(x + 0.05, t, wide) - c) / 0.05
  const len = Math.hypot(1, slope)
  const speed = 0.02 * (0.75 + 0.5 * Math.exp(-lane * lane)) // the core runs fastest
  const pull = (c + lane * width - y) * 0.08
  return [speed / len, (speed * slope) / len + pull] as const
}
