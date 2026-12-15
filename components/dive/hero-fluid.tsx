'use client'

import { useEffect, useRef } from 'react'
import { FRAG, VERT } from './hero-fluid-shader'
import { figureMask } from './liquid-figures'

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

function compile(gl: WebGLRenderingContext) {
  const prog = gl.createProgram()!
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    gl.attachShader(prog, s)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  return prog
}

/** The hero's liquid. A click on the right side raises an animal or figure out of it, with a ripple. */
export function HeroFluid() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const host = cv?.closest('section')
    if (!cv || !host) return
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const gl = conn?.saveData ? null : cv.getContext('webgl', { antialias: false, alpha: false })
    const prog = gl && compile(gl)
    if (!gl || !prog) return
    const u = (name: string) => gl.getUniformLocation(prog, name)
    const uRes = u('uRes'),
      uT = u('uT'),
      uFigP = u('uFigP'),
      uRip = u('uRip')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = innerWidth < 760
    const scale = small ? 0.4 : 0.5

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4))
    for (const [k, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ] as const)
      gl.texParameteri(gl.TEXTURE_2D, k, v)
    gl.uniform1i(u('uFig'), 0)

    const rip = [0, 0, -1]
    const fig = [0, 0, -1, small ? 0.55 : 0.7]
    let lastFig = -1

    // Clicks only count on the liquid away from the copy: the right side on desktop, the top on phones.
    const at = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      const ux = (e.clientX - r.left) / r.width
      const uy = 1 - (e.clientY - r.top) / r.height
      return {
        r,
        ux,
        uy,
        ok: (small ? uy > 0.55 : ux > 0.55) && !(e.target as HTMLElement).closest('a,button'),
      }
    }
    // the liquid ignores movement; only the cursor says where it can be clicked
    const onMove = (e: PointerEvent) => {
      host.style.cursor = at(e).ok ? 'pointer' : ''
    }
    const onDown = (e: PointerEvent) => {
      const { r, ux, uy, ok } = at(e)
      if (!ok) return
      const qx = ux * (r.width / r.height) * 1.4,
        qy = uy * 1.4
      rip.splice(0, 3, qx, qy, 0)
      const m = figureMask(lastFig)
      lastFig = m.index
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m.canvas)
      // keep the whole figure on the liquid side, clear of the headline
      const aspect = (r.width / r.height) * 1.4
      fig[0] = small
        ? Math.min(Math.max(qx, fig[3]! / 2), aspect - fig[3]! / 2)
        : Math.max(qx, aspect * 0.63 + fig[3]! / 2)
      fig[0] = Math.min(fig[0]!, aspect - fig[3]! / 2)
      fig[1] = Math.min(Math.max(qy, small ? 0.75 : fig[3]! / 2 + 0.25), 1.4 - fig[3]! / 2 - 0.1)
      fig[2] = 0
    }
    if (!still) {
      host.addEventListener('pointerdown', onDown)
      host.addEventListener('pointermove', onMove)
    }

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = !!e?.isIntersecting))
    io.observe(cv)
    let raf = 0
    let last = performance.now()
    const t0 = last - 4000
    const draw = (now: number) => {
      raf = still ? 0 : requestAnimationFrame(draw)
      if (!visible && !still) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const w = Math.round(cv.clientWidth * scale),
        h = Math.round(cv.clientHeight * scale)
      if (cv.width !== w || cv.height !== h) {
        cv.width = w
        cv.height = h
        gl.viewport(0, 0, w, h)
      }
      if (rip[2]! >= 0) rip[2] = rip[2]! + dt
      if (fig[2]! >= 0) fig[2] = fig[2]! + dt
      gl.uniform2f(uRes, w, h)
      gl.uniform1f(uT, (now - t0) / 1000)
      gl.uniform4f(uFigP, fig[0]!, fig[1]!, fig[2]! > 5 ? -1 : fig[2]!, fig[3]!)
      gl.uniform3f(uRip, rip[0]!, rip[1]!, rip[2]!)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      host.removeEventListener('pointerdown', onDown)
      host.removeEventListener('pointermove', onMove)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [])

  return (
    <div aria-hidden="true" className="hero-fluid absolute inset-0 overflow-hidden">
      <canvas ref={ref} className="absolute inset-0 size-full" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.09] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
      <div className="absolute inset-x-0 bottom-0 h-[24vh] bg-gradient-to-b from-transparent to-[var(--dive-bg,#237a7e)]" />
      <p className="text-night absolute right-[var(--gutter)] bottom-[14vh] hidden animate-pulse items-center gap-2 rounded-full bg-white/90 px-4 py-2 font-mono text-xs tracking-[0.06em] uppercase shadow-lg md:inline-flex">
        <span aria-hidden="true" className="size-2 rounded-full bg-[#ff7a59]" />
        Click the liquid
      </p>
    </div>
  )
}
