'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useThreeScene, pointer, type SceneCtx } from './use-three-scene'
import { cn } from '@/lib/utils/cn'
import { drawCard, type CardInfo } from './draw-card'

export type ReelFrame = {
  label: string
  href: string
  src?: string
  card?: Omit<CardInfo, 'label'>
}

const R = 5.2
const W = 2.53
const H = 1.584

export function Reel({ frames, hint }: { frames: ReelFrame[]; hint: string }) {
  const spin = useRef({ drag: 0, vel: 0, moved: 0 })
  const router = useRouter()

  const build = ({ T, scene, camera, el, small }: SceneCtx) => {
    // pull back on phones so the front card fits the screen
    if (small) camera.position.z = 11.5
    const group = new T.Group()
    scene.add(group)
    const loader = new T.TextureLoader()
    const list = frames.length >= 10 ? frames : [...frames, ...frames].slice(0, 12)
    const meshes: InstanceType<typeof T.Mesh>[] = []
    const paint = () =>
      list.forEach((f, i) => {
        const mat = meshes[i]!.material as InstanceType<typeof T.MeshBasicMaterial>
        if (f.src) {
          loader.load(f.src, (tx) => {
            tx.colorSpace = T.SRGBColorSpace
            mat.map = tx
            mat.color.set(0xffffff)
            mat.needsUpdate = true
          })
        } else {
          void drawCard({ label: f.label, line: '', meta: '', ...f.card }).then((cv) => {
            const tx = new T.CanvasTexture(cv)
            tx.colorSpace = T.SRGBColorSpace
            tx.anisotropy = 4
            mat.map = tx
            mat.color.set(0xffffff)
            mat.needsUpdate = true
          })
        }
      })
    list.forEach((f, i) => {
      const geo = new T.PlaneGeometry(W, H, 24, 1)
      const pos = geo.attributes.position!
      for (let v = 0; v < pos.count; v++) {
        const px = pos.getX(v)
        pos.setZ(v, R * Math.cos(px / R) - R)
        pos.setX(v, R * Math.sin(px / R))
      }
      const mat = new T.MeshBasicMaterial({
        color: 0x1b4a4d,
        side: T.FrontSide,
        transparent: true,
      })
      const m = new T.Mesh(geo, mat)
      const a = (i / list.length) * Math.PI * 2
      m.position.set(Math.sin(a) * R, 0, Math.cos(a) * R)
      m.rotation.y = a
      m.userData.href = f.href
      group.add(m)
      meshes.push(m)
    })
    void document.fonts.ready.then(paint)

    let down = false
    let lastX = 0
    const ray = new T.Raycaster()
    const ndc = new T.Vector2()
    el.addEventListener('pointerdown', (e) => {
      down = true
      lastX = e.clientX
      spin.current.moved = 0
      el.setPointerCapture(e.pointerId)
    })
    el.addEventListener('pointermove', (e) => {
      if (!down) return
      const dx = e.clientX - lastX
      spin.current.moved += Math.abs(dx)
      spin.current.vel = dx * 0.004
      spin.current.drag += spin.current.vel
      lastX = e.clientX
    })
    el.addEventListener('pointerup', (e) => {
      down = false
      if (spin.current.moved > 6) return
      const r = el.getBoundingClientRect()
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      ray.setFromCamera(ndc, camera)
      const front = ray.intersectObjects(meshes)[0]
      const href = front?.object.userData.href as string | undefined
      if (href) router.push(href)
    })
    el.addEventListener('pointercancel', () => (down = false))

    const wp = new T.Vector3()
    return {
      update(t: number, p: number) {
        if (!down) {
          spin.current.drag += spin.current.vel
          spin.current.vel *= 0.94
        }
        group.rotation.y = p * Math.PI * 1.4 + spin.current.drag + t * 0.03
        group.rotation.x = 0.04 + pointer.sy * 0.04
        meshes.forEach((m) => {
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
          'h-[min(57vh,528px)] cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing',
          ready ? 'opacity-100' : 'opacity-0'
        )}
      />
      <ul
        className={cn(
          'flex snap-x gap-3 overflow-x-auto pb-2',
          ready ? 'sr-only' : 'absolute inset-0 items-center'
        )}
      >
        {frames.map((f) => (
          <li key={f.label} className="w-[280px] flex-none snap-start">
            <Link
              href={f.href}
              className="block overflow-hidden rounded-lg border border-white/15 bg-[#133f42] text-white"
            >
              {f.src ? (
                <Image
                  src={f.src}
                  alt={f.label}
                  width={1280}
                  height={800}
                  sizes="280px"
                  className="h-auto w-full"
                />
              ) : (
                <span className="block p-5">
                  {f.card?.icon ? (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      fill="none"
                      stroke={f.card.accent ?? 'currentColor'}
                      strokeWidth={1.6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mb-4 size-8"
                      dangerouslySetInnerHTML={{ __html: f.card.icon }}
                    />
                  ) : null}
                  <span className="text-aqua block font-mono text-xs">{f.card?.meta}</span>
                  <span className="mt-6 block text-2xl font-bold tracking-[-0.03em]">
                    {f.label}
                  </span>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="font-mono text-xs tracking-[0.06em] uppercase opacity-80">{hint}</p>
        <div className={cn('flex gap-2', !ready && 'invisible')}>
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Spin the reel left"
            className="grid size-10 place-items-center rounded-full border border-current/25 hover:bg-white/10"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Spin the reel right"
            className="grid size-10 place-items-center rounded-full border border-current/25 hover:bg-white/10"
          >
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
