'use client'

import { useEffect } from 'react'
import { PHASE_AT } from './dive-phase'

type RGB = [number, number, number]
const HERO_WATER: RGB = [35, 122, 126]

const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB

/** Colour stops along the page: the hero's teal, then every shade each stage holds. */
function stops(track: HTMLElement): [number, RGB][] {
  const vh = innerHeight
  const hero = track.querySelector('section')
  const heroEnd = hero ? hero.getBoundingClientRect().bottom + scrollY : vh
  const out: [number, RGB][] = [
    [0, HERO_WATER],
    [heroEnd - vh, HERO_WATER],
  ]
  for (const st of track.querySelectorAll<HTMLElement>('[data-stage]')) {
    const top = st.getBoundingClientRect().top + scrollY
    const run = Math.max(1, st.offsetHeight - vh)
    const shades = (st.dataset.shades ?? '').split(',').filter(Boolean).map(hex)
    if (shades.length === 3) {
      const [a, b, c] = shades as [RGB, RGB, RGB]
      out.push(
        [top, a],
        [top + run * PHASE_AT.hold1, a],
        [top + run * PHASE_AT.mid1, b],
        [top + run * PHASE_AT.mid2, b],
        [top + run * PHASE_AT.hold3, c],
        [top + run, c]
      )
    } else if (shades[0]) {
      out.push([top, shades[0]], [top + run, shades[0]])
    }
  }
  return out
}

function colourAt(list: [number, RGB][], y: number) {
  for (let i = 1; i < list.length; i++) {
    const [b, cb] = list[i]!
    if (y <= b) {
      const [a, ca] = list[i - 1]!
      const f = b > a ? (y - a) / (b - a) : 1
      return ca.map((v, k) => Math.round(v + (cb[k]! - v) * f)).join(',')
    }
  }
  return list[list.length - 1]![1].join(',')
}

/** Paints the Dive track one solid water colour for where you are on the page. */
export function DiveColor() {
  useEffect(() => {
    const track = document.querySelector<HTMLElement>('[data-dive-track]')
    if (!track) return
    let list = stops(track)
    let raf = 0
    let docH = document.documentElement.scrollHeight
    const paint = () => {
      raf = 0
      if (document.documentElement.scrollHeight !== docH) {
        docH = document.documentElement.scrollHeight
        list = stops(track)
      }
      const c = `rgb(${colourAt(list, scrollY)})`
      track.style.background = c
      // the hero liquid fades into this, so there is no seam where it ends
      track.style.setProperty('--dive-bg', c)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint)
    }
    const onResize = () => {
      list = stops(track)
      onScroll()
    }
    paint()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onResize)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [])
  return null
}
