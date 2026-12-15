'use client'

import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'

/**
 * The Seam — Digitribe's signature connective element. A thin line that runs down
 * the left gutter and "draws in" as you scroll, rendering the brand thesis: two
 * founders, two lanes, one continuous team. Decorative only (aria-hidden,
 * pointer-events:none), desktop-only, and fully static under reduced motion / no-JS.
 *
 * A two-channel registration line (accent + secondary, slightly offset).
 */
export function Seam() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const height = useTransform(scrollYProgress, [0, 1], ['4%', '100%'])

  // Reduced motion / pre-hydration: a fully-drawn static seam carries the same meaning.
  const drawn = reduced ? { height: '100%' } : { height }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 z-0 hidden md:block"
      style={{ left: 'clamp(14px, 3.5vw, 44px)', height: '100vh', width: 7 }}
    >
      {/* blue channel */}
      <motion.div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 2,
          borderRadius: 2,
          background: 'var(--color-secondary)',
          opacity: 0.5,
          ...drawn,
        }}
      />
      {/* pink channel, offset — the registration "misprint" */}
      <motion.div
        style={{
          position: 'absolute',
          left: 4,
          top: 0,
          width: 2,
          borderRadius: 2,
          background: 'var(--color-accent)',
          opacity: 0.55,
          ...drawn,
        }}
      />
    </div>
  )
}
