'use client'

import { useThreeScene, pointer, type SceneCtx } from '@/components/scene/use-three-scene'
import { SIMPLEX_3D } from '@/components/scene/noise'

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const band = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

function trackProgress(track: HTMLElement) {
  const r = track.getBoundingClientRect()
  return clamp(-r.top / Math.max(1, r.height - innerHeight))
}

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
  const dark = () => document.documentElement.getAttribute('data-mode') === 'dark'

  // Surface splash
  const uT = { value: 0 }
  const uAmp = { value: 0.28 }
  const uO = { value: 1 }
  const uD = { value: new T.Color('#3fa9ae') }
  const blobMat = new T.ShaderMaterial({
    transparent: true,
    uniforms: {
      uT,
      uAmp,
      uO,
      uD,
      uA: { value: new T.Color('#85CED1') },
      uL: { value: new T.Color('#f4fbfb') },
    },
    vertexShader:
      SIMPLEX_3D +
      `uniform float uT; uniform float uAmp; varying vec3 vN; varying vec3 vV; varying float vNz;
      void main(){ float n=snoise(normal*1.4+vec3(uT*0.22))+0.35*snoise(normal*3.0-vec3(uT*0.35)); vNz=n;
      vec4 mv=modelViewMatrix*vec4(position+normal*n*uAmp,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz);
      gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uA; uniform vec3 uD; uniform vec3 uL; uniform float uO; varying vec3 vN; varying vec3 vV; varying float vNz;
      void main(){ float f=pow(1.0-max(dot(normalize(vN),normalize(vV)),0.0),2.2);
      vec3 c=mix(uD,uA,smoothstep(-0.6,0.9,vNz)*0.75+f*0.6)+uL*pow(f,5.0)*0.9; gl_FragColor=vec4(c,0.95*uO); }`,
  })
  const blob = new T.Mesh(new T.IcosahedronGeometry(1.5, small ? 24 : 48), blobMat)
  scene.add(blob)

  // Plankton: each particle has a drifting home, a position and a velocity
  const N = small ? 1100 : 2400
  const home = new Float32Array(N * 3)
  const pos = new Float32Array(N * 3)
  const vel = new Float32Array(N * 3)
  const speed = new Float32Array(N)
  for (let i = 0; i < N; i++) {
    const x = (Math.random() - 0.5) * 16
    const y = (Math.random() - 0.5) * 10
    const z = (Math.random() - 0.5) * 6
    home.set([x, y, z], i * 3)
    pos.set([x, y, z], i * 3)
    speed[i] = 0.3 + Math.random()
  }
  const pGeo = new T.BufferGeometry()
  pGeo.setAttribute('position', new T.BufferAttribute(pos, 3))
  const pMat = new T.PointsMaterial({
    color: 0xd6f4f5,
    map: glow,
    size: small ? 0.07 : 0.055,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  scene.add(new T.Points(pGeo, pMat))

  // Constellation for the AI stage
  const nodes: InstanceType<typeof T.Vector3>[] = []
  for (let i = 0; i < 48; i++)
    nodes.push(
      new T.Vector3((Math.random() - 0.5) * 7.5, (Math.random() - 0.5) * 4.4, (Math.random() - 0.5) * 3)
    )
  const lp: number[] = []
  nodes.forEach((a, i) =>
    nodes.forEach((b, j) => j > i && a.distanceTo(b) < 1.6 && lp.push(a.x, a.y, a.z, b.x, b.y, b.z))
  )
  const lGeo = new T.BufferGeometry()
  lGeo.setAttribute('position', new T.Float32BufferAttribute(lp, 3))
  const lMat = new T.LineBasicMaterial({
    color: 0xb4f1f3,
    transparent: true,
    opacity: 0,
    blending: T.AdditiveBlending,
  })
  const nMat = new T.PointsMaterial({
    color: 0xffffff,
    map: glow,
    size: 0.22,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  // wide soft halo under each star
  const haloMat = new T.PointsMaterial({
    color: 0x85ced1,
    map: glow,
    size: 0.9,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  const net = new T.Group()
  net.add(new T.LineSegments(lGeo, lMat))
  const nGeo = new T.BufferGeometry().setFromPoints(nodes)
  net.add(new T.Points(nGeo, haloMat))
  net.add(new T.Points(nGeo, nMat))
  scene.add(net)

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
  let burst = 0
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
    burst = 1
    const r = ripples[nextRipple++ % ripples.length]!
    r.m.position.copy(w)
    r.age = 0
    r.m.visible = true
  }
  track.addEventListener('pointerdown', onDown)

  return {
    update(t: number) {
      const p = trackProgress(track)
      const deepMode = dark()
      // splash at the surface, sinks and fades as the dive starts
      uT.value = t
      uAmp.value = 0.28 + burst * 0.35
      burst *= 0.94
      uO.value = 1 - band(0.1, 0.26, p)
      uD.value.set(deepMode ? '#0b3a3c' : '#3fa9ae')
      const wide = innerWidth > 900
      blob.position.set(
        (wide ? 1.95 : 0) + pointer.sx * 0.3,
        (wide ? 0.25 : 1.55) - p * 7 + pointer.sy * 0.2,
        0
      )
      blob.scale.setScalar(wide ? 0.82 : 0.5)
      blob.rotation.set(t * 0.08 + pointer.sy * 0.3, t * 0.12 + pointer.sx * 0.4, 0)
      blob.visible = uO.value > 0.01

      // plankton
      pMat.opacity = band(0.12, 0.3, p) * (1 - band(0.52, 0.64, p)) * 0.85
      const drift = 0.006 - band(0.3, 0.45, p) * 0.022
      const hover = toWorld(((pointer.x + 1) / 2) * innerWidth, ((1 - pointer.y) / 2) * innerHeight)
      if (hover && pMat.opacity > 0.05) push(hover, 1.1, 0.012)
      for (let i = 0; i < N; i++) {
        const k = i * 3
        let hy = home[k + 1]! + drift * speed[i]!
        if (hy > 5) hy = -5
        if (hy < -5) hy = 5
        home[k + 1] = hy
        home[k] = home[k]! + Math.sin(t * 0.3 + i) * 0.0015
        for (let a = 0; a < 3; a++) {
          const v = vel[k + a]! * 0.9
          vel[k + a] = v
          pos[k + a] = pos[k + a]! + v + (home[k + a]! - pos[k + a]!) * 0.02
        }
      }
      pGeo.attributes.position!.needsUpdate = true

      // constellation in the deep
      const on = band(0.6, 0.74, p)
      lMat.opacity = on * 0.75
      nMat.opacity = on
      nMat.size = 0.22 + Math.sin(t * 2.1) * 0.03
      haloMat.opacity = on * (0.32 + Math.sin(t * 1.3) * 0.08)
      net.rotation.y = t * 0.07 + pointer.sx * 0.3
      net.position.x = wide ? 2 : 0
      net.visible = on > 0.01

      for (const r of ripples) {
        if (!r.m.visible) continue
        r.age += 0.022
        const s = 0.2 + r.age * 2.6
        r.m.scale.set(s, s, 1)
        const mat = r.m.material as InstanceType<typeof T.MeshBasicMaterial>
        mat.color.set(p < 0.3 && !deepMode ? 0x2a8d92 : 0xffffff)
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
