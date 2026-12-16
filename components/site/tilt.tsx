'use client'

import { useRef } from 'react'
import { cn } from '@/lib/utils/cn'

/**
 * Tilts its child in 3D towards the pointer, with a soft light that follows it, then settles back.
 * Fine pointers only; nothing moves for touch or reduced motion.
 */
export function Tilt({
  children,
  max = 7,
  className,
}: {
  children: React.ReactNode
  max?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const ok = () =>
    matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || !ok()) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.transition = 'transform 120ms ease-out'
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg)`
    el.style.setProperty('--gx', `${x * 100}%`)
    el.style.setProperty('--gy', `${y * 100}%`)
    el.style.setProperty('--glare', '1')
  }
  const leave = () => {
    const el = ref.current
    if (!el) return
    el.style.transition = 'transform 700ms var(--ease-spring)'
    el.style.transform = ''
    el.style.setProperty('--glare', '0')
  }
  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={cn('relative will-change-transform [transform-style:preserve-3d]', className)}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-[var(--glare,0)] transition-opacity duration-500 [background:radial-gradient(40%_50%_at_var(--gx,50%)_var(--gy,50%),rgba(255,255,255,0.18),transparent_70%)]"
      />
    </div>
  )
}
