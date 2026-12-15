import Link from 'next/link'
import { cn } from '@/lib/utils/cn'

/** Wordmark. Swapped for the final Bindu mark once the identity is signed off. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Digitribe home"
      className={cn('text-ink text-[1.35rem] font-bold tracking-[-0.05em]', className)}
    >
      digitribe<span className="text-aqua">.</span>
    </Link>
  )
}
