'use client'

import { useEffect } from 'react'
import { phaseHolds, phaseWeights, stageProgress } from './dive-phase'

type RGB = [number, number, number]
const HERO_WATER: RGB = [35, 122, 126]

const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB

/** Brand aqua tone per mode: soft Aqua Splash on the light page, deep aqua on the dark one. */
const TINT = { light: '#d9f0f1', dark: '#0c3436' }

/** A stage shade: a hex colour, 'bg' for the page colour, or 'tint' for the aqua tone, per mode. */
function shade(token: string): RGB {
  const dark = document.documentElement.dataset.mode === 'dark'
  if (token === 'tint') return hex(dark ? TINT.dark : TINT.light)
  // the AI sky: night in dark mode, a light star chart (white, then soft aqua) in light mode
  if (token === 'sky') return dark ? hex('#05181b') : shade('bg')
  if (token === 'sky2') return dark ? hex('#020c0e') : hex(TINT.light)
  if (token !== 'bg') return hex(token)
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
  return /^#[0-9a-f]{6}$/i.test(bg) ? hex(bg) : [255, 255, 255]
}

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
    const shades = (st.dataset.shades ?? '').split(',').filter(Boolean).map(shade)
    if (shades.length > 1) {
      phaseHolds(shades.length).forEach(([from, to], i) =>
        out.push([top + run * from, shades[i]!], [top + run * to, shades[i]!])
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
    const pinned = [...track.querySelectorAll<HTMLElement>('[data-stage]')].filter(
      (st) => (st.dataset.shades ?? '').split(',').length > 1
    )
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
      // pinned stages: phase weights and progress fills, for anything that follows the phases
      for (const st of pinned) {
        const sp = stageProgress(st)
        const n = (st.dataset.shades ?? '').split(',').length
        phaseWeights(sp, n).forEach((w, i) => {
          st.style.setProperty(`--p${i + 1}`, w.toFixed(3))
          st.style.setProperty(`--f${i + 1}`, Math.min(1, Math.max(0, sp * n - i)).toFixed(3))
        })
      }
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
    // the page colour changes with the mode switch
    const modeWatch = new MutationObserver(onResize)
    modeWatch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-mode'],
    })
    return () => {
      modeWatch.disconnect()
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [])
  return null
}
