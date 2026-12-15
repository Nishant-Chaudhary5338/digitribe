'use client'

import { useThreeScene, type SceneCtx } from '@/components/scene/use-three-scene'
import { activeStage, phaseWeights, stageProgress } from './dive-phase'
import { figureTargets, type StageFigures } from './particle-figures'
import { createNightSky } from './night-sky'
import { FLOWS } from './particle-flows'

/** A soft round glow, so points render as light rather than hard squares. */
function glowTexture(T: SceneCtx['T']) {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const x = c.getContext('2d')!
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.85)')
  g.addColorStop(0.6, 'rgba(255,255,255,0.18)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = g
  x.fillRect(0, 0, 64, 64)
  return new T.CanvasTexture(c)
}

function build({ T, scene, camera, el, small }: SceneCtx) {
  const glow = glowTexture(T)
  const track = (el.closest('[data-dive-track]') as HTMLElement) ?? el

  // Plankton: each particle has a drifting home, a position and a velocity
  const N = small ? 700 : 1400
  const home = new Float32Array(N * 3)
  const pos = new Float32Array(N * 3)
  const vel = new Float32Array(N * 3)
  const speed = new Float32Array(N)
  const drift = new Float32Array(N * 2)
  const tint = new Float32Array(N * 3)
  const glowTint = new Float32Array(N * 3)
  const inkTint = new Float32Array(N * 3)
  const stages = [...track.querySelectorAll<HTMLElement>('[data-stage]')]
  for (let i = 0; i < N; i++) {
    const x = (Math.random() - 0.5) * 16
    const y = (Math.random() - 0.5) * 10
    // depth: most motes far back and dim, a few close and bright
    const z = -5 + Math.pow(Math.random(), 0.6) * 6.5
    home.set([x, y, z], i * 3)
    pos.set([x, y, z], i * 3)
    speed[i] = 0.3 + Math.random()
    const b = 0.18 + 0.82 * Math.pow(Math.random(), 2.2) * ((z + 5) / 6.5 + 0.3)
    glowTint.set([b * 0.86, b, b], i * 3)
    // on a white page: near motes strong aqua, far ones fading towards white
    const a = Math.min(1, b * 1.4)
    inkTint.set([1 - a * 0.77, 1 - a * 0.38, 1 - a * 0.36], i * 3)
  }
  // the first FIG motes also form the Build figures: give them full, even brightness
  const FIG = Math.round(N * 0.75)
  for (let i = 0; i < FIG; i++) {
    glowTint.set([0.92, 1, 1], i * 3)
    inkTint.set([0.07, 0.38, 0.4], i * 3)
  }
  tint.set(glowTint)
  // stages whose particles gather into figures (Build), and the AI stage's night sky
  const figs: Record<string, StageFigures> = {}
  const night = createNightSky(T, scene, glow, small)
  let nightOn = 0
  let figWide = innerWidth > 900
  const loadFigs = () => {
    void figureTargets('build', FIG, figWide).then((f) => {
      if (f) figs.build = f
    })
  }
  loadFigs()
  let form = 0
  let figKey = ''
  const pGeo = new T.BufferGeometry()
  pGeo.setAttribute('position', new T.BufferAttribute(pos, 3))
  pGeo.setAttribute('color', new T.BufferAttribute(tint, 3))
  const pMat = new T.PointsMaterial({
    vertexColors: true,
    map: glow,
    size: small ? 0.085 : 0.07,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  pGeo.setDrawRange(FIG, N - FIG)
  scene.add(new T.Points(pGeo, pMat))
  // the figure motes: same buffers, their own layer, so they can grow and brighten as they gather
  const fGeo = new T.BufferGeometry()
  fGeo.setAttribute('position', pGeo.attributes.position!)
  fGeo.setAttribute('color', pGeo.attributes.color!)
  fGeo.setDrawRange(0, FIG)
  const fMat = pMat.clone()
  scene.add(new T.Points(fGeo, fMat))
  const baseSize = pMat.size
  const figSize = small ? 0.11 : 0.095

  // Bokeh: a few large, faint, out-of-focus orbs close to the lens
  const B = small ? 8 : 14
  const bPos = new Float32Array(B * 3)
  for (let i = 0; i < B; i++)
    bPos.set(
      [(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 7, 2 + Math.random() * 2.5],
      i * 3
    )
  const bGeo = new T.BufferGeometry()
  bGeo.setAttribute('position', new T.BufferAttribute(bPos, 3))
  const bMat = new T.PointsMaterial({
    color: 0xc9f1f2,
    map: glow,
    size: small ? 1.1 : 1.4,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  scene.add(new T.Points(bGeo, bMat))
  let inkMode = false

  // Pointer in world space on the z=0 plane, for hover push and click scatter
  const ray = new T.Raycaster()
  const plane = new T.Plane(new T.Vector3(0, 0, 1), 0)
  const hit = new T.Vector3()
  const ndc = new T.Vector2()
  const toWorld = (cx: number, cy: number) => {
    const r = el.getBoundingClientRect()
    ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(ndc, camera)
    return ray.ray.intersectPlane(plane, hit) ? hit.clone() : null
  }
  const push = (at: InstanceType<typeof T.Vector3>, radius: number, strength: number) => {
    for (let i = 0; i < N; i++) {
      const k = i * 3
      const dx = pos[k]! - at.x
      const dy = pos[k + 1]! - at.y
      const d = Math.hypot(dx, dy)
      if (d < radius && d > 0.0001) {
        const f = (1 - d / radius) * strength
        vel[k] = vel[k]! + (dx / d) * f
        vel[k + 1] = vel[k + 1]! + (dy / d) * f
        vel[k + 2] = vel[k + 2]! + (Math.random() - 0.5) * f
      }
    }
  }
  const ripples = Array.from({ length: 4 }, () => {
    const m = new T.Mesh(
      new T.RingGeometry(0.965, 1, 96),
      new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })
    )
    m.visible = false
    scene.add(m)
    return { m, age: 1 }
  })
  let nextRipple = 0
  const onDown = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest('a,button,input,textarea,select,label')) return
    const w = toWorld(e.clientX, e.clientY)
    if (!w) return
    push(w, 2.6, 0.55)
    const r = ripples[nextRipple++ % ripples.length]!
    r.m.position.copy(w)
    r.age = 0
    r.m.visible = true
  }
  track.addEventListener('pointerdown', onDown)

  return {
    update(t: number) {
      const wide = innerWidth > 900
      if (wide !== figWide) {
        figWide = wide
        loadFigs()
      }

      // plankton: follow the current of the stage in view, easing into each new one
      const vh = innerHeight
      const { index, sp } = activeStage(stages)
      const key = stages[Math.max(0, index)]?.dataset.stage ?? 'build'
      const flows = FLOWS[key] ?? FLOWS.build!
      const w = flows.length > 1 ? phaseWeights(sp, flows.length) : [1]
      const first = stages[0]?.getBoundingClientRect().top ?? vh
      const enter = Math.min(1, Math.max(0, (vh - first) / vh))
      // light page under the Build stage: aqua motes, normal blending; elsewhere glowing light
      const ink = key === 'build' && document.documentElement.dataset.mode !== 'dark'
      if (ink !== inkMode) {
        inkMode = ink
        tint.set(ink ? inkTint : glowTint)
        pGeo.attributes.color!.needsUpdate = true
        for (const m of [pMat, fMat]) {
          m.blending = ink ? T.NormalBlending : T.AdditiveBlending
          m.needsUpdate = true
        }
      }
      pMat.opacity = (ink ? 0.85 : 0.8) * enter * (1 - nightOn * 0.7)
      fMat.opacity = Math.min(1, pMat.opacity + form * 0.4)
      fMat.size = baseSize + (figSize - baseSize) * form
      bMat.opacity = ink ? 0 : 0.07 * enter
      for (let i = 0; i < B; i++) {
        const k = i * 3
        bPos[k] = bPos[k]! + Math.sin(t * 0.1 + i) * 0.0015
        bPos[k + 1] = bPos[k + 1]! + 0.0015 + Math.cos(t * 0.13 + i) * 0.001
        if (bPos[k + 1]! > 4.5) bPos[k + 1] = -4.5
      }
      bGeo.attributes.position!.needsUpdate = true
      // figures gather while their stage holds the screen, and morph between its phases
      const held = stages.find((st) => {
        const r = st.getBoundingClientRect()
        return !!figs[st.dataset.stage ?? ''] && r.top < vh * 0.35 && r.bottom > vh * 0.65
      })
      if (held) figKey = held.dataset.stage ?? ''
      form += ((held ? 1 : 0) - form) * 0.035
      const cur = figs[figKey]?.targets
      const curEl = stages.find((st) => st.dataset.stage === figKey)
      const fw = cur && curEl ? phaseWeights(stageProgress(curEl), cur.length) : []
      // the night sky fills in while the AI stage holds the screen
      const aiEl = stages.find((st) => st.dataset.stage === 'ai')
      const ar = aiEl?.getBoundingClientRect()
      const aiHeld = !!ar && ar.top < vh * 0.5 && ar.bottom > vh * 0.5
      nightOn += ((aiHeld ? 1 : 0) - nightOn) * 0.04
      night.update(aiEl ? phaseWeights(stageProgress(aiEl), 2) : [], nightOn, t)
      for (let i = 0; i < N; i++) {
        const k = i * 3
        const x = home[k]!,
          y = home[k + 1]!
        let tx = 0,
          ty = 0
        for (let f = 0; f < flows.length; f++) {
          if (w[f]! < 0.001) continue
          const [vx, vy] = flows[f]!(x, y, t + i * 0.01)
          tx += vx * w[f]!
          ty += vy * w[f]!
        }
        const d = i * 2
        drift[d] = drift[d]! + (tx * speed[i]! - drift[d]!) * 0.04
        drift[d + 1] = drift[d + 1]! + (ty * speed[i]! - drift[d + 1]!) * 0.04
        let hx = x + drift[d]!,
          hy = y + drift[d + 1]!
        if (hx > 8.5) hx = -8.5
        if (hx < -8.5) hx = 8.5
        if (hy > 5.5) hy = -5.5
        if (hy < -5.5) hy = 5.5
        home[k] = hx
        home[k + 1] = hy
        let gx = hx,
          gy = hy,
          gz = home[k + 2]!
        if (cur && i < FIG && form > 0.001) {
          let fx = 0,
            fy = 0
          for (let p = 0; p < cur.length; p++) {
            fx += cur[p]![i * 2]! * fw[p]!
            fy += cur[p]![i * 2 + 1]! * fw[p]!
          }
          // a slight shimmer so a figure stays alive while it holds
          fx += Math.sin(t * 1.3 + i) * 0.004
          fy += Math.cos(t * 1.1 + i * 1.7) * 0.004
          gx += (fx - gx) * form
          gy += (fy - gy) * form
          gz += (0.4 - gz) * form
        }
        for (let a = 0; a < 3; a++) {
          const v = vel[k + a]! * 0.9
          vel[k + a] = v
          const goal = a === 0 ? gx : a === 1 ? gy : gz
          pos[k + a] = pos[k + a]! + v + (goal - pos[k + a]!) * 0.06
        }
      }
      pGeo.attributes.position!.needsUpdate = true

      for (const r of ripples) {
        if (!r.m.visible) continue
        r.age += 0.022
        const s = 0.2 + r.age * 2.6
        r.m.scale.set(s, s, 1)
        const mat = r.m.material as InstanceType<typeof T.MeshBasicMaterial>
        mat.color.set(0xffffff)
        mat.opacity = Math.max(0, 0.7 * (1 - r.age))
        if (r.age >= 1) r.m.visible = false
      }
    },
  }
}

/** The living backdrop of the Dive: one WebGL layer pinned behind the home page stages. */
export function DiveScene() {
  const { ref } = useThreeScene<HTMLDivElement>(build, { z: 8 })
  return <div ref={ref} aria-hidden="true" className="absolute inset-0" />
}
