import Link from 'next/link'

const NAV_COLS = [
  {
    heading: 'WORK',
    links: [
      { label: 'Services', href: '/dtc/services' },
      { label: 'About', href: '/dtc/about' },
      { label: 'Free Audit', href: '/dtc/audit' },
      { label: 'Store', href: '/store' },
    ],
  },
  {
    heading: 'TRIBE',
    links: [
      { label: 'Contact', href: '/dtc/contact' },
      { label: 'Workshop', href: '/workshop' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
] as const

export function StudioFooter() {
  return (
    <footer
      style={{
        background: 'var(--color-bg-inverse)',
        color: 'var(--color-text-on-inverse)',
        borderTop: '2.5px solid var(--color-border)',
        fontFamily: 'var(--font-mono)',
      }}
    >
      {/* Top band */}
      <div
        className="flex w-full items-center justify-between border-b px-5 py-5 sm:px-8 lg:px-12"
        style={{ borderBottomColor: 'rgba(244, 239, 226, 0.15)' }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '1.5rem',
            letterSpacing: '-0.04em',
            color: 'var(--color-text-on-inverse)',
          }}
        >
          Digitribe<span style={{ color: 'var(--color-accent)' }}>.</span>
        </span>
        <span
          className="text-xs tracking-[0.12em] uppercase opacity-50"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          EST. 2026
        </span>
      </div>

      {/* Main footer grid */}
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 lg:grid-cols-4">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-2">
            <p
              className="mb-8 max-w-xs text-2xl leading-tight font-bold"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                color: 'var(--color-text-on-inverse)',
                letterSpacing: '-0.03em',
              }}
            >
              CODE, CONTENT,
              <br />
              CONVERSIONS —<br />
              UNDER ONE ROOF.
            </p>
            <p
              className="mb-8 max-w-xs text-sm leading-relaxed opacity-70"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-on-inverse)' }}
            >
              // the assistant in the corner? we built it the way we&apos;d build yours — the AI
              SDK, real guardrails, real evals. ask it anything.
            </p>
            <Link
              href="/saas"
              className="text-xs tracking-[0.1em] uppercase opacity-50 transition-opacity hover:opacity-80"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-on-inverse)' }}
            >
              Switch view → SaaS
            </Link>
          </div>

          {/* Nav columns */}
          {NAV_COLS.map((col) => (
            <div key={col.heading}>
              <h3
                className="mb-5 text-[11px] tracking-[0.12em] uppercase opacity-50"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-on-inverse)' }}
              >
                {col.heading}
              </h3>
              <ul className="flex list-none flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm opacity-70 transition-opacity hover:opacity-100"
                      style={{
                        color: 'var(--color-text-on-inverse)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 flex flex-col items-center justify-between gap-3 border-t pt-6 text-[11px] tracking-[0.08em] uppercase opacity-50 sm:flex-row"
          style={{
            borderTopColor: 'rgba(244, 239, 226, 0.15)',
            fontFamily: 'var(--font-mono)',
            color: 'var(--color-text-on-inverse)',
          }}
        >
          <span>&copy; 2026 · MADE IN DELHI · STILL PRINTING</span>
          <span>DIGITRIBE.WORLD</span>
        </div>
      </div>
    </footer>
  )
}
