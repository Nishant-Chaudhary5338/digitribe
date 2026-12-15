'use client'

import { useEffect, useRef, useState } from 'react'
import type * as THREE from 'three'

export type ThreeModule = typeof THREE
export type SceneCtx = {
  T: ThreeModule
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  el: HTMLElement
  small: boolean
}
export type SceneApi = {
  update: (time: number, progress: number) => void
  resize?: (w: number, h: number) => void
}
type Options = { fov?: number; z?: number }

export const pointer = { x: 0, y: 0, sx: 0, sy: 0 }
let pointerBound = false
function bindPointer() {
  if (pointerBound) return
  pointerBound = true
  addEventListener(
    'pointermove',
    (e) => {
      pointer.x = (e.clientX / innerWidth) * 2 - 1
      pointer.y = -((e.clientY / innerHeight) * 2 - 1)
    },
    { passive: true }
  )
}

function webglOk() {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

function saveData() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
  return Boolean(nav.connection?.saveData)
}

/**
 * Mounts a three.js scene into the returned ref once it nears the viewport and the
 * browser is idle. Renders only while visible; one still frame for reduced motion;
 * nothing at all without WebGL or with Save-Data (the fallback stays).
 */
export function useThreeScene<E extends HTMLElement>(
  build: (ctx: SceneCtx) => SceneApi,
  opts: Options = {}
) {
  const ref = useRef<E>(null)
  const [ready, setReady] = useState(false)
  const buildRef = useRef(build)

  useEffect(() => {
    const el = ref.current
    if (!el || !webglOk() || saveData()) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = innerWidth < 760
    bindPointer()

    let disposed = false
    let started = false
    let visible = false
    let raf = 0
    let teardown = () => {}

    const start = async () => {
      if (started) return
      started = true
      const T = await import('three')
      if (disposed) return
      const renderer = new T.WebGLRenderer({
        antialias: !small,
        alpha: true,
        powerPreference: 'high-performance',
      })
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.25 : 1.6))
      renderer.setClearColor(0x000000, 0)
      renderer.domElement.setAttribute('aria-hidden', 'true')
      renderer.domElement.style.cssText = 'width:100%;height:100%;display:block'
      el.appendChild(renderer.domElement)
      const scene = new T.Scene()
      const camera = new T.PerspectiveCamera(opts.fov ?? 35, 1, 0.1, 100)
      camera.position.z = opts.z ?? 6
      const api = buildRef.current({ T, scene, camera, el, small })

      const size = () => {
        const w = el.clientWidth
        const h = el.clientHeight
        if (!w || !h) return
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        api.resize?.(w, h)
      }
      const progress = () => {
        const r = el.getBoundingClientRect()
        return Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)))
      }
      const frame = (t: number) => {
        pointer.sx += (pointer.x - pointer.sx) * 0.05
        pointer.sy += (pointer.y - pointer.sy) * 0.05
        api.update(t / 1000, progress())
        renderer.render(scene, camera)
      }
      const loop = (t: number) => {
        if (!visible) return
        frame(t)
        raf = requestAnimationFrame(loop)
      }
      const ro = new ResizeObserver(size)
      ro.observe(el)
      size()
      frame(4000)
      setReady(true)
      if (visible && !reduced) raf = requestAnimationFrame(loop)

      play = () => {
        if (!reduced) {
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(loop)
        } else frame(4000)
      }
      teardown = () => {
        cancelAnimationFrame(raf)
        ro.disconnect()
        scene.traverse((o) => {
          const m = o as THREE.Mesh
          m.geometry?.dispose()
          const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : []
          mats.forEach((mat) => {
            Object.values(mat).forEach(
              (v) => (v as THREE.Texture)?.isTexture && (v as THREE.Texture).dispose()
            )
            mat.dispose()
          })
        })
        renderer.dispose()
        renderer.domElement.remove()
      }
    }
    let play = () => {}

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting)
        if (visible && !started) {
          const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number })
            .requestIdleCallback
          if (idle) idle(() => void start())
          else setTimeout(() => void start(), 200)
        } else if (visible) play()
        else cancelAnimationFrame(raf)
      },
      { rootMargin: '200px 0px' }
    )
    io.observe(el)

    return () => {
      disposed = true
      io.disconnect()
      teardown()
    }
  }, [opts.fov, opts.z])

  return { ref, ready }
}
