'use client'

import { useEffect } from 'react'

const STOPS: [number, [number, number, number]][] = [
  [0, [35, 122, 126]],
  [0.5, [12, 52, 54]],
  [1, [6, 22, 24]],
]

function colourAt(p: number) {
  for (let i = 1; i < STOPS.length; i++) {
    const [b, cb] = STOPS[i]!
    if (p <= b) {
      const [a, ca] = STOPS[i - 1]!
      const f = (p - a) / (b - a)
      return ca.map((v, k) => Math.round(v + (cb[k]! - v) * f)).join(',')
    }
  }
  return STOPS[STOPS.length - 1]![1].join(',')
}

/** Paints the Dive track one solid water colour that deepens as you scroll, and drives the stage glows. */
export function DiveColor() {
  useEffect(() => {
    const track = document.querySelector<HTMLElement>('[data-dive-track]')
    if (!track) return
    const stages = [...track.querySelectorAll<HTMLElement>('[data-stage]')]
    let raf = 0
    const paint = () => {
      raf = 0
      const r = track.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)))
      const c = `rgb(${colourAt(p)})`
      track.style.background = c
      // the hero liquid fades into this, so there is no seam where it ends
      track.style.setProperty('--dive-bg', c)
      // each stage: how far it has travelled through the screen, and the three glow weights
      for (const st of stages) {
        const b = st.getBoundingClientRect()
        const sp = Math.min(1, Math.max(0, (innerHeight - b.top) / (b.height + innerHeight)))
        const peak = 1 - Math.abs(sp * 2 - 1)
        st.style.setProperty('--sp', sp.toFixed(3))
        st.style.setProperty('--w1', `${Math.round(30 + 65 * (1 - sp))}%`)
        st.style.setProperty('--w2', `${Math.round(20 + 75 * peak)}%`)
        st.style.setProperty('--w3', `${Math.round(30 + 65 * sp)}%`)
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint)
    }
    paint()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return null
}
