/** A constellation as drawn on star charts: stars in a unit square (centred on 0, y up) and the lines between them. */
export type Constellation = {
  name: string
  /** How large it is drawn, relative to the stage's sky slot. */
  scale: number
  stars: [x: number, y: number, bright: number][]
  lines: [a: number, b: number][]
}

/** Real star patterns people know on sight, laid out as they appear in the sky. */
export const CONSTELLATIONS: Record<string, Constellation[]> = {
  ai: [
    {
      // the Big Dipper: a three-star handle and a four-star bowl
      name: 'Big Dipper',
      scale: 0.7,
      stars: [
        [-0.5, 0.06, 0.8], // Alkaid
        [-0.3, 0.17, 0.8], // Mizar
        [-0.12, 0.2, 0.9], // Alioth
        [0.05, 0.16, 0.5], // Megrez
        [0.13, -0.14, 0.7], // Phecda
        [0.44, -0.2, 0.75], // Merak
        [0.5, 0.15, 0.95], // Dubhe
      ],
      lines: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 3],
      ],
    },
    {
      // Orion: shoulders, the three-star belt, and his feet
      name: 'Orion',
      scale: 0.86,
      stars: [
        [-0.2, 0.36, 1], // Betelgeuse
        [0.17, 0.3, 0.8], // Bellatrix
        [-0.02, 0.5, 0.5], // Meissa
        [-0.08, 0.0, 0.8], // Alnitak
        [0.0, 0.03, 0.85], // Alnilam
        [0.08, 0.06, 0.75], // Mintaka
        [-0.17, -0.42, 0.75], // Saiph
        [0.24, -0.36, 1], // Rigel
      ],
      lines: [
        [2, 0],
        [2, 1],
        [0, 3],
        [1, 5],
        [3, 4],
        [4, 5],
        [3, 6],
        [5, 7],
      ],
    },
  ],
}

/**
 * Particle targets for one constellation: most motes evenly along its lines, the rest gathered
 * on its stars (brighter stars gather more), in the constellation's unit square.
 */
export function constellationPoints(c: Constellation, count: number) {
  const out = new Float32Array(count * 2)
  const onStars = Math.round(count * 0.28)
  const onLines = count - onStars
  const lens = c.lines.map(([a, b]) => {
    const [ax, ay] = c.stars[a]!
    const [bx, by] = c.stars[b]!
    return Math.hypot(bx - ax, by - ay)
  })
  const total = lens.reduce((s, l) => s + l, 0)
  let i = 0
  c.lines.forEach(([a, b], li) => {
    const [ax, ay] = c.stars[a]!
    const [bx, by] = c.stars[b]!
    const n = li === c.lines.length - 1 ? onLines - i : Math.round((onLines * lens[li]!) / total)
    for (let j = 0; j < n && i < onLines; j++, i++) {
      const f = (j + 0.5) / n
      out[i * 2] = ax + (bx - ax) * f
      out[i * 2 + 1] = ay + (by - ay) * f
    }
  })
  const weight = c.stars.reduce((s, st) => s + st[2], 0)
  for (let k = 0; i < count; k++) {
    const [sx, sy, br] = c.stars[k % c.stars.length]!
    if (Math.random() > br / (weight / c.stars.length) / 1.4) continue
    const r = Math.random() * 0.012
    const a = Math.random() * Math.PI * 2
    out[i * 2] = sx + Math.cos(a) * r
    out[i * 2 + 1] = sy + Math.sin(a) * r
    i++
  }
  return out
}
