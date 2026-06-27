/**
 * Store route-group layout — applies the "Quiet Modern" store theme (dark,
 * monochrome, one accent) and the store top chrome. A modern sibling of the
 * marketing themes; see docs/store/handoff-redesign/MODERN-DIRECTION.md.
 */
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { StoreNav } from '../../components/store/store-nav'

// Store is built but not yet launched — keep it out of search indexes until release.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div
      data-theme="store"
      className="min-h-screen bg-[var(--color-bg-page)] font-[family-name:var(--font-body)] text-[var(--color-text-body)] antialiased"
    >
      <StoreNav />
      <div id="main">{children}</div>
    </div>
  )
}
