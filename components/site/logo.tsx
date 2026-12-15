import Link from 'next/link'
import { LOCKUP, MARK } from './bindu-paths'
import { cn } from '@/lib/utils/cn'

/** The Bindu identity, drawn inline so it takes the brand colour of the current mode. */
export function BinduLockup({ className }: { className?: string }) {
  return (
    <svg
      viewBox={LOCKUP.viewBox}
      role="img"
      aria-label="Digitribe"
      className={cn('h-7 w-auto text-[var(--brand)]', className)}
      dangerouslySetInnerHTML={{ __html: LOCKUP.body }}
    />
  )
}

export function BinduMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox={MARK.viewBox}
      aria-hidden="true"
      className={cn('size-8 text-[var(--brand)]', className)}
      dangerouslySetInnerHTML={{ __html: MARK.body }}
    />
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Digitribe home" className={cn('inline-flex items-center', className)}>
      <BinduLockup className="h-[26px] lg:h-7" />
    </Link>
  )
}
