import Link from 'next/link'

/** Store top chrome — real routes (the prototype's bottom pill was a demo device). */
export function StoreNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-hairline)] bg-[color-mix(in_srgb,var(--color-bg-page)_80%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1080px] items-center justify-between px-7">
        <Link href="/store" className="flex items-baseline gap-2">
          <span className="text-[17px] font-bold tracking-[-0.02em] text-[var(--color-text-primary)]">
            digitribe
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[var(--color-text-faint)] uppercase">
            / store
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-[13px] text-[var(--color-text-muted)]">
          <Link href="/store#business" className="hover:text-[var(--color-text-primary)]">
            For businesses
          </Link>
          <Link href="/store#builder" className="hover:text-[var(--color-text-primary)]">
            For builders
          </Link>
          <Link
            href="/"
            className="rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 py-1.5 text-[12px] text-[var(--color-text-primary)] hover:border-[var(--color-border-strong)]"
          >
            Agency site
          </Link>
        </nav>
      </div>
    </header>
  )
}
