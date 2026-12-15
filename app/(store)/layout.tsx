/**
 * Store route-group layout: the aqua store theme and the store top chrome,
 * styled to match the main site.
 */
import type { ReactNode } from 'react'
import { StoreNav } from '../../components/store/store-nav'

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div
      data-theme="store"
      className="min-h-screen bg-[var(--color-bg-page)] font-[family-name:var(--font-body)] text-[var(--color-text-body)] antialiased"
    >
      <StoreNav />
      <div id="main-content">{children}</div>
    </div>
  )
}
