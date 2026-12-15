'use client'

import { useEffect, useRef, useState } from 'react'

/** What the middle word cycles through: the whole offer, one word at a time. */
const WORDS = ['content', 'campaigns', 'stores', 'AI agents']
const HOLD_MS = 2400
const INTRO_MS = 1700

/**
 * The hero headline. Its words rise out of the liquid on load and the coral full stop drops in
 * last; then the middle word rolls through what we do. Screen readers get the plain sentence.
 */
export function HeroHeadline({ text }: { text: string }) {
  const [i, setI] = useState(0)
  const [widths, setWidths] = useState<number[]>([])
  const measure = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const read = () => {
      const kids = measure.current?.children
      if (kids) setWidths([...kids].map((k) => (k as HTMLElement).offsetWidth))
    }
    read()
    void document.fonts.ready.then(read)
    addEventListener('resize', read)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches)
      return () => removeEventListener('resize', read)
    let timer = 0
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        if (!document.hidden) setI((n) => (n + 1) % WORDS.length)
      }, HOLD_MS)
    }, INTRO_MS)
    return () => {
      removeEventListener('resize', read)
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [])

  const word = (w: string, d: number, extra = '') => (
    <span className="hero-rise inline-block" style={{ animationDelay: `${d}ms` }}>
      {w}
      {extra}
    </span>
  )

  return (
    <h1 className="text-[clamp(3.25rem,10vw,10.5rem)] leading-[0.86] tracking-[-0.045em] text-white [text-shadow:0_2px_30px_rgba(255,255,255,0.18),0_1px_2px_rgba(0,0,0,0.25)]">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="block font-normal">
        {word('Code,', 150)}{' '}
        <span className="hero-rise inline-block" style={{ animationDelay: '300ms' }}>
          <span
            className="relative -mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom transition-[width] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
            style={{ width: widths[i] ? `${widths[i]}px` : undefined }}
          >
            {/* the current word sets the line height; the rolling words sit over it */}
            <span className="invisible whitespace-nowrap">{WORDS[i]}</span>
            {WORDS.map((w, k) => {
              const off = (k - i + WORDS.length) % WORDS.length
              const y = off === 0 ? 0 : off === WORDS.length - 1 ? -115 : 115
              return (
                <span
                  key={w}
                  className="absolute top-0 left-0 whitespace-nowrap transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                  style={{
                    transform: `translateY(${y}%)`,
                    opacity: off === 0 ? 1 : 0,
                    filter: off === 0 ? 'blur(0)' : 'blur(6px)',
                  }}
                >
                  {w}
                </span>
              )
            })}
          </span>
          ,
        </span>
      </span>
      <span aria-hidden="true" className="block font-extrabold">
        {word('conversions', 450)}
        <span
          className="hero-drop inline-block text-[#ff7a59]"
          style={{ animationDelay: '1050ms' }}
        >
          .
        </span>
      </span>
      {/* hidden measurer: each word's width, so the slot can glide between them */}
      <span
        ref={measure}
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-0 left-0 font-normal whitespace-nowrap"
      >
        {WORDS.map((w) => (
          <span key={w} className="inline-block">
            {w}
          </span>
        ))}
      </span>
    </h1>
  )
}
