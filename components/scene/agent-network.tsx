'use client'

import { useThreeScene, pointer, type SceneCtx } from './use-three-scene'

function build({ T, scene, small }: SceneCtx) {
  const N = small ? 34 : 60
  const nodes: InstanceType<typeof T.Vector3>[] = []
  for (let i = 0; i < N; i++) {
    const th = Math.random() * Math.PI * 2
    const ph = Math.acos(2 * Math.random() - 1)
    const r = 1.6 + Math.random() * 1.2
    nodes.push(
      new T.Vector3(
        r * Math.sin(ph) * Math.cos(th),
        r * Math.sin(ph) * Math.sin(th) * 0.7,
        r * Math.cos(ph)
      )
    )
  }
  const edges: [number, number][] = []
  nodes.forEach((a, i) =>
    nodes.forEach((b, j) => {
      if (j > i && a.distanceTo(b) < 1.25) edges.push([i, j])
    })
  )
  const lp = new Float32Array(edges.length * 6)
  edges.forEach(([i, j], k) => {
    const a = nodes[i]!
    const b = nodes[j]!
    lp.set([a.x, a.y, a.z, b.x, b.y, b.z], k * 6)
  })
  const group = new T.Group()
  const lg = new T.BufferGeometry()
  lg.setAttribute('position', new T.BufferAttribute(lp, 3))
  group.add(
    new T.LineSegments(
      lg,
      new T.LineBasicMaterial({ color: 0x85ced1, transparent: true, opacity: 0.2 })
    )
  )
  group.add(
    new T.Points(
      new T.BufferGeometry().setFromPoints(nodes),
      new T.PointsMaterial({ color: 0xe6f7f7, size: 0.075, transparent: true, opacity: 0.9 })
    )
  )
  const P = Math.min(edges.length, 56)
  const pulses = Array.from({ length: P }, () => ({
    e: edges[(Math.random() * edges.length) | 0]!,
    t: Math.random(),
    sp: 0.004 + Math.random() * 0.01,
  }))
  const pp = new Float32Array(P * 3)
  const pg = new T.BufferGeometry()
  pg.setAttribute('position', new T.BufferAttribute(pp, 3))
  group.add(
    new T.Points(
      pg,
      new T.PointsMaterial({
        color: 0x85ced1,
        size: 0.12,
        transparent: true,
        blending: T.AdditiveBlending,
      })
    )
  )
  scene.add(group)
  const tmp = new T.Vector3()
  return {
    update(t: number) {
      if (edges.length) {
        pulses.forEach((p, i) => {
          p.t += p.sp
          if (p.t > 1) {
            p.t = 0
            p.e = edges[(Math.random() * edges.length) | 0]!
          }
          tmp.lerpVectors(nodes[p.e[0]]!, nodes[p.e[1]]!, p.t)
          pp.set([tmp.x, tmp.y, tmp.z], i * 3)
        })
        pg.attributes.position!.needsUpdate = true
      }
      group.position.x = innerWidth > 900 ? 2.2 : 0
      group.rotation.y = t * 0.07 + pointer.sx * 0.35
      group.rotation.x = pointer.sy * 0.2
    },
  }
}

/** 3D moment 3: agents passing work along a calm glowing network. Decorative. */
export function AgentNetwork() {
  const { ref } = useThreeScene<HTMLDivElement>(build, { z: 7 })
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-75" />
  )
}
