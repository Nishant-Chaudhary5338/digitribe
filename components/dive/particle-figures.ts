import { CONSTELLATIONS, constellationPoints } from './constellations'
import { FIGURE_ICONS } from './figure-icons'

const SVG_NS = 'http://www.w3.org/2000/svg'

/**
 * Points spaced evenly along the real geometry of one icon (its paths, circles and rects),
 * in a unit square centred on 0 with y up. Tracing the centre line keeps every shape exact.
 */
async function iconPoints(body: string, count: number) {
  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden'
  svg.innerHTML = body
  document.body.appendChild(svg)
  const shapes = [
    ...svg.querySelectorAll<SVGGeometryElement>('path,circle,rect,line,polyline,polygon,ellipse'),
  ]
  const lengths = shapes.map((e) => e.getTotalLength())
  const total = lengths.reduce((a, b) => a + b, 0) || 1
  const pts: number[] = []
  shapes.forEach((el, i) => {
    const len = lengths[i]!
    const n = Math.max(3, Math.round((count * len) / total))
    for (let j = 0; j < n; j++) {
      const p = el.getPointAtLength(((j + 0.5) / n) * len)
      pts.push(p.x / 24 - 0.5, 0.5 - p.y / 24)
    }
  })
  svg.remove()
  const out = new Float32Array(count * 2)
  const have = pts.length / 2
  for (let i = 0; i < count; i++) {
    const k = Math.floor((i * have) / count) * 2
    out[i * 2] = pts[k]!
    out[i * 2 + 1] = pts[k + 1]!
  }
  return out
}

/** Where each stage's figures sit, and how big, in world units. */
const SLOTS: Record<string, { wide: Slot[]; small: Slot[] }> = {
  build: {
    wide: [
      { x: 1.55, y: 0.85, s: 1.55 },
      { x: 3.05, y: 0.15, s: 1.2 },
      { x: 2.0, y: -1.15, s: 1.3 },
    ],
    small: [
      { x: -0.95, y: 2.35, s: 0.85 },
      { x: 0.2, y: 2.65, s: 0.7 },
      { x: 1.1, y: 2.2, s: 0.65 },
    ],
  },
  ai: {
    wide: [{ x: 2.15, y: 0.05, s: 3.7 }],
    small: [{ x: 0, y: 2.25, s: 2.3 }],
  },
}
type Slot = { x: number; y: number; s: number }

export type StageFigures = {
  /** Per phase: an (x, y) target for each figure particle. */
  targets: Float32Array[]
  /** Per phase, for constellations: the stars' world (x, y) and brightness, for the star glows. */
  stars?: Float32Array[]
}

const place = (pts: Float32Array, slot: Slot, out: Float32Array, i: number, p: number) => {
  out[i * 2] = slot.x + pts[p * 2]! * slot.s
  out[i * 2 + 1] = slot.y + pts[p * 2 + 1]! * slot.s
}

/**
 * Targets for a stage's figure particles, one set per phase. Particle i forms part of a figure
 * in every phase, so between phases it streams from one shape to the next.
 */
export async function figureTargets(
  stage: string,
  count: number,
  wide: boolean
): Promise<StageFigures | null> {
  const slots = SLOTS[stage]?.[wide ? 'wide' : 'small']
  if (!slots) return null
  const skies = CONSTELLATIONS[stage]
  if (skies) {
    const sky = (c: (typeof skies)[number]) => ({ ...slots[0]!, s: slots[0]!.s * c.scale })
    const targets = skies.map((c) => {
      const pts = constellationPoints(c, count)
      const out = new Float32Array(count * 2)
      for (let i = 0; i < count; i++) place(pts, sky(c), out, i, i)
      return out
    })
    const stars = skies.map((c) => {
      const slot = sky(c)
      const out = new Float32Array(c.stars.length * 3)
      c.stars.forEach(([x, y, b], k) =>
        out.set([slot.x + x * slot.s, slot.y + y * slot.s, b], k * 3)
      )
      return out
    })
    return { targets, stars }
  }
  const phases = FIGURE_ICONS[stage]
  if (!phases) return null
  const targets = await Promise.all(
    phases.map(async (icons) => {
      const out = new Float32Array(count * 2)
      const per = Math.ceil(count / icons.length)
      const sets = await Promise.all(icons.map((b) => iconPoints(b, per)))
      for (let i = 0; i < count; i++) {
        const f = i % icons.length
        place(sets[f]!, slots[f]!, out, i, Math.floor(i / icons.length))
      }
      return out
    })
  )
  return { targets }
}
