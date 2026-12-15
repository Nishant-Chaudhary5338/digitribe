import Link from 'next/link'

/** Stands in for the Buy button while the store is closed (see lib/store/launch.ts). */
export function ComingSoonBadge({ price }: { price: number }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex h-9 items-center rounded-[var(--radius-md)] bg-[var(--color-accent-soft)] px-4 text-sm font-semibold text-[var(--color-accent-text)]">
        Coming soon · ${price} one-time
      </span>
      <Link
        href="/contact"
        className="text-sm font-semibold text-[var(--color-text-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
      >
        Ask about early access
      </Link>
    </div>
  )
}
