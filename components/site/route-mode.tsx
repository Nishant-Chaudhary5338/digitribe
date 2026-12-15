'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/** Keeps the page mode right on client navigation: night on the home page, light elsewhere. */
export function RouteMode() {
  const pathname = usePathname()
  useEffect(() => {
    document.documentElement.setAttribute('data-mode', pathname === '/' ? 'dark' : 'light')
  }, [pathname])
  return null
}
