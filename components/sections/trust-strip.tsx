const CLAIMS = [
  '0 account managers',
  'you talk to the makers',
  'build + ads, one invoice',
  'EU & US hours',
]

export function TrustStrip() {
  // Hard dark band, mono, registration crosses.
  return (
    <section
      className="py-5"
      style={{
        background: 'var(--color-bg-inverse)',
        borderTop: '1px solid var(--color-border-decorative)',
        borderBottom: '1px solid var(--color-border-decorative)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8 lg:px-12">
        <p
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8125rem',
            letterSpacing: '0.04em',
            color: 'var(--color-text-on-inverse)',
            opacity: 0.78,
          }}
        >
          {CLAIMS.map((c, i) => (
            <span key={c} className="inline-flex items-center gap-3">
              <span aria-hidden="true" style={{ color: 'var(--color-accent)' }}>
                ✛
              </span>
              {c}
              {i === CLAIMS.length - 1 && (
                <span aria-hidden="true" style={{ color: 'var(--color-accent)' }}>
                  ✛
                </span>
              )}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
