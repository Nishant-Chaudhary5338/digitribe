import Link from 'next/link'
import { ArrowRight, Wrench } from 'lucide-react'
import { PRODUCT_ICONS } from '@/lib/store/icons'

/** One tool in a calm list: icon, name, one line, price. The detail lives on its own page. */
export function ProductRow({
  slug,
  name,
  tagline,
  price,
}: {
  slug: string
  name: string
  tagline: string
  price: number
}) {
  const Icon = PRODUCT_ICONS[slug] ?? Wrench
  return (
    <li>
      <Link
        href={`/store/${slug}`}
        className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-[var(--color-border)] py-6 transition-colors hover:bg-[var(--color-accent-soft)] sm:gap-7 sm:px-4"
      >
        <span className="grid size-12 place-items-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent-text)] transition-[transform,background-color] duration-500 ease-[var(--ease-spring)] group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-white">
          <Icon className="size-[22px]" strokeWidth={1.7} aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-2xl">
            {name}
          </span>
          <span className="mt-1 block text-[15px] text-[var(--color-text-muted)]">{tagline}</span>
        </span>
        <span className="flex items-center gap-4">
          <span className="hidden font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)] sm:block">
            ${price}
          </span>
          <span className="grid size-10 place-items-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-accent-text)] transition-[transform,background-color,color] group-hover:translate-x-1 group-hover:bg-[var(--color-accent-text)] group-hover:text-white">
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </span>
      </Link>
    </li>
  )
}
