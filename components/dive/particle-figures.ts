import { FIGURE_ICONS } from './figure-icons'

const RES = 128

/** Points along the strokes of one icon, in a unit square centred on 0 (y up). */
async function iconPoints(body: string, count: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${RES}" height="${RES}" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
  const img = new Image()
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  await img.decode()
  const c = document.createElement('canvas')
  c.width = c.height = RES
  const x = c.getContext('2d', { willReadFrequently: true })!
  x.drawImage(img, 0, 0)
  const data = x.getImageData(0, 0, RES, RES).data
  const ink: number[] = []
  for (let py = 0; py < RES; py++)
    for (let px = 0; px < RES; px++) if (data[(py * RES + px) * 4 + 3]! > 120) ink.push(px, py)
  const out = new Float32Array(count * 2)
  const n = ink.length / 2
  for (let i = 0; i < count; i++) {
    const k = Math.floor(Math.random() * n) * 2
    out[i * 2] = ink[k]! / RES - 0.5
    out[i * 2 + 1] = 0.5 - ink[k + 1]! / RES
  }
  return out
}

/** Where each phase's three figures sit, and how big, in world units. */
const SLOTS = {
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
}

/**
 * Targets for the figure particles of a stage: one (x, y) per particle per phase. Particle i
 * forms part of a figure in every phase, so between phases it streams from one shape to the next.
 */
export async function figureTargets(stage: string, count: number, wide: boolean) {
  const phases = FIGURE_ICONS[stage]
  if (!phases) return null
  const slots = wide ? SLOTS.wide : SLOTS.small
  return Promise.all(
    phases.map(async (icons) => {
      const out = new Float32Array(count * 2)
      const per = Math.ceil(count / icons.length)
      const sets = await Promise.all(icons.map((b) => iconPoints(b, per)))
      for (let i = 0; i < count; i++) {
        const f = i % icons.length
        const slot = slots[f]!
        const p = Math.floor(i / icons.length)
        out[i * 2] = slot.x + sets[f]![p * 2]! * slot.s
        out[i * 2 + 1] = slot.y + sets[f]![p * 2 + 1]! * slot.s
      }
      return out
    })
  )
}
