'use client'

import { useRef } from 'react'

/**
 * Pulls its child gently towards the pointer while hovered, then springs back on leave.
 * Fine pointers only; nothing moves for touch or for people who prefer reduced motion.
 */
export function Magnetic({
  children,
  strength = 0.28,
  className,
}: {
  children: React.ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const ok = () =>
    matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || !ok()) return
    const r = el.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) * strength
    const dy = (e.clientY - (r.top + r.height / 2)) * strength
    el.style.transition = 'transform 120ms ease-out'
    el.style.transform = `translate(${dx}px, ${dy}px)`
  }
  const leave = () => {
    const el = ref.current
    if (!el) return
    el.style.transition = 'transform 600ms cubic-bezier(0.2, 1.6, 0.4, 1)'
    el.style.transform = ''
  }
  return (
    <span
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={className ?? 'inline-flex will-change-transform'}
    >
      {children}
    </span>
  )
}
