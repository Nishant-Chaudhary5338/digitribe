'use client'

import { useEffect, useRef } from 'react'

/**
 * Publishes how far the hero has scrolled away (--exit, 0 to 1) on its section, so CSS can dive
 * the camera into the liquid as you leave: the surface tilts away and the headline sinks into it.
 */
export function HeroExit() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const host = ref.current?.closest('section')
    if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const paint = () => {
      raf = 0
      const r = host.getBoundingClientRect()
      const e = Math.min(1, Math.max(0, -r.top / (r.height * 0.85)))
      host.style.setProperty('--exit', e.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint)
    }
    paint()
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return <span ref={ref} hidden />
}
