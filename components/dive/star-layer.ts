import type { SceneCtx } from '@/components/scene/use-three-scene'

type T3 = SceneCtx['T']
type Tex = InstanceType<T3['Texture']>

/**
 * Glowing stars for constellation figures: per phase, a bright core and a soft aqua halo on
 * each star (brighter stars glow larger), cross-fading as the phases change.
 */
export function createStarLayer(
  T: T3,
  scene: InstanceType<T3['Scene']>,
  glow: Tex,
  phases: Float32Array[]
) {
  const layers = phases.map((stars) => {
    const n = stars.length / 3
    const pos = new Float32Array(n * 3)
    const col = new Float32Array(n * 3)
    for (let k = 0; k < n; k++) {
      pos.set([stars[k * 3]!, stars[k * 3 + 1]!, 0.45], k * 3)
      const b = 0.55 + 0.45 * stars[k * 3 + 2]!
      col.set([b * 0.92, b, b], k * 3)
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.BufferAttribute(pos, 3))
    geo.setAttribute('color', new T.BufferAttribute(col, 3))
    const mat = (size: number, color: number) =>
      new T.PointsMaterial({
        color,
        vertexColors: true,
        map: glow,
        size,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: T.AdditiveBlending,
      })
    const core = mat(0.34, 0xffffff)
    const halo = mat(1.25, 0x85ced1)
    scene.add(new T.Points(geo, halo), new T.Points(geo, core))
    return { core, halo }
  })
  return {
    /** weights: one per phase; form: how gathered the figure is (0 to 1). */
    update(weights: number[], form: number, t: number) {
      layers.forEach(({ core, halo }, p) => {
        const w = (weights[p] ?? 0) * form
        core.opacity = w
        core.size = 0.34 + Math.sin(t * 2 + p) * 0.03
        halo.opacity = w * (0.4 + Math.sin(t * 1.3 + p) * 0.08)
      })
    },
  }
}
