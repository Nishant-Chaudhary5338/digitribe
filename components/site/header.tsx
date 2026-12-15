'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from './logo'
import { ModeSwitch } from './mode-switch'
import { Button } from './button'
import { NAV, AUDIT_HREF } from '@/lib/content/nav'
import { cn } from '@/lib/utils/cn'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [deep, setDeep] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      // On the Dive home page, go dark glass while the header is over the deep water.
      const track = document.querySelector('[data-dive-track]')
      const end = document.querySelector('[data-dive-end]') ?? track
      if (!track || !end) return setDeep(false)
      const top = track.getBoundingClientRect().top + window.scrollY
      const bottom = end.getBoundingClientRect().bottom + window.scrollY
      setDeep(window.scrollY > top + window.innerHeight * 0.5 && window.scrollY < bottom - 72)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      data-mode={deep ? 'dark' : undefined}
      className={cn(
        'sticky top-0 z-50 w-full transition-[background-color,box-shadow,backdrop-filter] duration-300',
        scrolled
          ? 'bg-[color-mix(in_oklab,var(--bg)_82%,transparent)] shadow-[0_1px_0_var(--line)] backdrop-blur-md'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-[var(--gutter)] lg:h-[72px]">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? 'page' : undefined}
              className="text-body hover:text-ink aria-[current=page]:text-ink text-sm font-medium transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ModeSwitch className="hidden sm:grid" />
          <Button
            href={AUDIT_HREF}
            variant={pathname === '/' && !deep ? 'ink' : 'aqua'}
            className="hidden sm:inline-flex"
          >
            Book a free audit
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="bg-ink text-bg inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="bg-bg fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto px-[var(--gutter)] pt-8 pb-10 lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className="border-line text-ink border-b py-4 text-3xl font-semibold tracking-[-0.03em]"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 flex items-center gap-3">
          <Button href={AUDIT_HREF}>Book a free audit</Button>
          <ModeSwitch />
        </div>
      </div>
    </header>
  )
}
