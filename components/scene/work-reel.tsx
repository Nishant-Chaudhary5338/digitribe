'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useThreeScene, pointer, type SceneCtx } from './use-three-scene'
import { REEL_FRAMES } from '@/lib/content/cases'
import { cn } from '@/lib/utils/cn'

const R = 5.2
const W = 2.3
const H = 1.44

/** 3D moment 2: a curved reel of real project screens that spins with scroll and drag. */
export function WorkReel() {
  const spin = useRef({ drag: 0, vel: 0 })

  const build = ({ T, scene, el }: SceneCtx) => {
    const group = new T.Group()
    scene.add(group)
    const loader = new T.TextureLoader()
    const frames = [...REEL_FRAMES, ...REEL_FRAMES].slice(0, 12)
    frames.forEach((f, i) => {
      const geo = new T.PlaneGeometry(W, H, 24, 1)
      const pos = geo.attributes.position!
      for (let v = 0; v < pos.count; v++) {
        const px = pos.getX(v)
        pos.setZ(v, R * Math.cos(px / R) - R)
        pos.setX(v, R * Math.sin(px / R))
      }
      const mat = new T.MeshBasicMaterial({
        color: 0xdff2f3,
        side: T.DoubleSide,
        transparent: true,
      })
      loader.load(f.src, (tx) => {
        tx.colorSpace = T.SRGBColorSpace
        mat.map = tx
        mat.color.set(0xffffff)
        mat.needsUpdate = true
      })
      const m = new T.Mesh(geo, mat)
      const a = (i / frames.length) * Math.PI * 2
      m.position.set(Math.sin(a) * R, 0, Math.cos(a) * R)
      m.rotation.y = a
      group.add(m)
    })

    let down = false
    let lastX = 0
    el.addEventListener('pointerdown', (e) => {
      down = true
      lastX = e.clientX
      el.setPointerCapture(e.pointerId)
    })
    el.addEventListener('pointermove', (e) => {
      if (!down) return
      spin.current.vel = (e.clientX - lastX) * 0.004
      spin.current.drag += spin.current.vel
      lastX = e.clientX
    })
    const up = () => (down = false)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)

    const wp = new T.Vector3()
    return {
      update(t: number, p: number) {
        if (!down) {
          spin.current.drag += spin.current.vel
          spin.current.vel *= 0.94
        }
        group.rotation.y = p * Math.PI * 1.4 + spin.current.drag + t * 0.03
        group.rotation.x = 0.04 + pointer.sy * 0.04
        group.children.forEach((c) => {
          const m = c as InstanceType<typeof T.Mesh>
          wp.setFromMatrixPosition(m.matrixWorld)
          ;(m.material as InstanceType<typeof T.MeshBasicMaterial>).opacity =
            0.25 + 0.75 * Math.min(1, Math.max(0, (wp.z + R) / (2 * R)))
        })
      },
    }
  }

  const { ref, ready } = useThreeScene<HTMLDivElement>(build, { z: 9.4, fov: 34 })
  const nudge = (dir: number) => {
    spin.current.vel += dir * 0.06
  }

  return (
    <div className="relative">
      <div
        ref={ref}
        aria-hidden="true"
        className={cn(
          'h-[min(52vh,480px)] cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing',
          ready ? 'opacity-100' : 'opacity-0'
        )}
      />
      {/* Readable, keyboard-friendly list of the same frames; the visual fallback without WebGL. */}
      <ul
        className={cn(
          'flex snap-x gap-3 overflow-x-auto pb-2',
          ready ? 'sr-only' : 'absolute inset-0 items-center'
        )}
      >
        {REEL_FRAMES.map((f) => (
          <li key={f.src} className="w-[280px] flex-none snap-start">
            <Link href={f.href} className="border-line block overflow-hidden rounded-lg border">
              <Image
                src={f.src}
                alt={f.label}
                width={1280}
                height={800}
                sizes="280px"
                className="h-auto w-full"
              />
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-mute font-mono text-xs tracking-[0.06em] uppercase">
          Drag the reel, or open a project below
        </p>
        <div className={cn('flex gap-2', !ready && 'invisible')}>
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Spin the reel left"
            className="border-line text-ink hover:bg-bg-2 grid size-10 place-items-center rounded-full border"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Spin the reel right"
            className="border-line text-ink hover:bg-bg-2 grid size-10 place-items-center rounded-full border"
          >
            →
          </button>
        </div>
      </div>
    </div>
  )
}
