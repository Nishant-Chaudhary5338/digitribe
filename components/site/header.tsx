'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from './logo'
import { Button } from './button'
import { NAV, AUDIT_HREF } from '@/lib/content/nav'
import { cn } from '@/lib/utils/cn'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header
        // always the dark glass bar, so the nav reads over the liquid, the water and light pages alike
        data-mode="dark"
        className="sticky top-0 z-50 w-full bg-[color-mix(in_oklab,var(--bg)_86%,transparent)] shadow-[0_1px_0_var(--line)] backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-[var(--gutter)] lg:h-[72px]">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {NAV.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? 'page' : undefined}
                className="nav-line text-body hover:text-ink aria-[current=page]:text-ink text-sm font-medium transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button href={AUDIT_HREF} variant="aqua" className="hidden sm:inline-flex">
              Book a free audit
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="press bg-ink text-bg inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold lg:hidden"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>
      {/* outside the header: its backdrop blur would trap a fixed panel inside the 64px bar */}
      <div
        id="mobile-menu"
        // animated in and out; inert while closed, so it is out of reach exactly as if hidden
        inert={!open}
        className={cn(
          'bg-bg fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto px-[var(--gutter)] pt-8 pb-10 transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out)] lg:hidden',
          open
            ? 'menu-open visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-2 opacity-0'
        )}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {NAV.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className="menu-item border-line text-ink border-b py-4 text-3xl font-semibold tracking-[-0.03em]"
              style={{ animationDelay: `${60 + i * 60}ms` }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 flex items-center gap-3">
          <Button href={AUDIT_HREF}>Book a free audit</Button>
        </div>
      </div>
    </>
  )
}
