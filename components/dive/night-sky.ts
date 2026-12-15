import type { SceneCtx } from '@/components/scene/use-three-scene'
import { SKIES } from './constellations'

type T3 = SceneCtx['T']

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/**
 * The AI stage's night: a dense, twinkling starfield across the whole screen, and per phase a
 * region of real constellations drawn as connected lines that trace themselves in, with
 * glowing stars at every joint.
 */
export function createNightSky(
  T: T3,
  scene: InstanceType<T3['Scene']>,
  glow: InstanceType<T3['Texture']>,
  small: boolean
) {
  const mats: {
    m: InstanceType<T3['Material']> & { color: InstanceType<T3['Color']> }
    dark: number
    light: number
  }[] = []
  const points = (
    pos: Float32Array,
    col: Float32Array,
    size: number,
    color = 0xffffff,
    light = 0x1f7378
  ) => {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.BufferAttribute(pos, 3))
    geo.setAttribute('color', new T.BufferAttribute(col, 3))
    const mat = new T.PointsMaterial({
      color,
      vertexColors: true,
      map: glow,
      size,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
    scene.add(new T.Points(geo, mat))
    mats.push({ m: mat, dark: color, light })
    return mat
  }

  // starfield: three twinkle groups so the sky shimmers unevenly
  const field = [0, 1, 2].map((g) => {
    const n = small ? 1300 : 3200
    const pos = new Float32Array(n * 3)
    const col = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      pos.set(
        [(Math.random() - 0.5) * 18, (Math.random() - 0.5) * 11, -1.5 - Math.random() * 2],
        i * 3
      )
      const b = 0.4 + 0.6 * Math.pow(Math.random(), 2.4)
      const cool = Math.random() < 0.3
      col.set(cool ? [b * 0.78, b * 0.95, b] : [b, b, b * 0.96], i * 3)
    }
    return points(pos, col, [0.045, 0.064, 0.095][g]!)
  })

  const phases = SKIES[small ? 'small' : 'wide'].map((region) => {
    const linePos: number[] = []
    const starPos: number[] = []
    const starCol: number[] = []
    for (const { c, x, y, s } of region) {
      const at = (k: number) => [x + c.stars[k]![0] * s, y + c.stars[k]![1] * s] as const
      for (const [a, b] of c.lines) linePos.push(...at(a), 0.4, ...at(b), 0.4)
      c.stars.forEach(([, , br], k) => {
        starPos.push(...at(k), 0.45)
        const v = 0.55 + 0.45 * br
        starCol.push(v * 0.92, v, v)
      })
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(linePos, 3))
    const lineMat = new T.LineBasicMaterial({
      color: 0xa8e6e8,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
    scene.add(new T.LineSegments(geo, lineMat))
    mats.push({ m: lineMat, dark: 0xa8e6e8, light: 0x2a8287 })
    const sp = new Float32Array(starPos)
    const sc = new Float32Array(starCol)
    return {
      geo,
      segs: linePos.length / 6,
      lineMat,
      core: points(sp, sc, 0.3, 0xffffff, 0x0c3436),
      halo: points(sp, sc, 1.1, 0x85ced1, 0x85ced1),
    }
  })

  // dark mode: glowing light on the night; light mode: a printed star chart in deep aqua
  let lightMode: boolean | null = null
  const setMode = (light: boolean) => {
    lightMode = light
    for (const { m, dark, light: ink } of mats) {
      m.color.set(light ? ink : dark)
      m.blending = light ? T.NormalBlending : T.AdditiveBlending
      m.needsUpdate = true
    }
  }

  return {
    /** weights: one per phase; on: how present the sky is (0 to 1); light: light page mode. */
    update(weights: number[], on: number, t: number, light: boolean) {
      if (light !== lightMode) setMode(light)
      const dim = light ? 0.6 : 1
      field.forEach((m, g) => {
        m.opacity = on * dim * (0.85 + 0.15 * Math.sin(t * (0.9 + g * 0.6) + g * 2.1))
      })
      phases.forEach((p, i) => {
        const w = (weights[i] ?? 0) * on
        // the lines trace themselves in as the phase arrives
        p.geo.setDrawRange(0, Math.round(p.segs * smooth(0.05, 0.85, w)) * 2)
        p.lineMat.opacity = w * (light ? 0.65 : 0.55)
        p.core.opacity = w
        p.core.size = 0.3 + Math.sin(t * 2 + i) * 0.03
        p.halo.opacity = w * (light ? 0.3 : 0.42 + Math.sin(t * 1.3 + i) * 0.08)
      })
    },
  }
}
