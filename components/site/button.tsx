import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils/cn'
import { Magnetic } from './magnetic'

type Variant = 'aqua' | 'ink' | 'light' | 'line'

const BASE = 'press group inline-flex items-stretch gap-[3px] text-sm font-semibold'
const FACE: Record<Exclude<Variant, 'line'>, string> = {
  aqua: 'bg-aqua text-night group-hover:bg-[#a6dfe1]',
  ink: 'bg-ink text-bg group-hover:bg-deep group-hover:text-white',
  light: 'bg-white text-night group-hover:bg-aqua',
}

export interface ButtonProps {
  href: string
  children: React.ReactNode
  variant?: Variant
  className?: string
  external?: boolean
}

/** The site's one button: a label block plus an arrow block that swaps on hover. */
export function Button({ href, children, variant = 'aqua', className, external }: ButtonProps) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  if (variant === 'line') {
    return (
      <Link
        href={href}
        {...ext}
        className={cn(
          'text-ink inline-flex items-center gap-1.5 border-b-[1.5px] border-current pb-0.5 text-sm font-semibold transition-[gap] hover:gap-2.5',
          className
        )}
      >
        {children}
        <ArrowRight aria-hidden="true" className="size-[1em]" />
      </Link>
    )
  }
  const face = FACE[variant]
  return (
    <Magnetic>
      <Link href={href} {...ext} className={cn(BASE, className)}>
        <span className={cn('rounded-md px-4 py-3 transition-colors duration-200', face)}>
          {children}
        </span>
        <span
          aria-hidden="true"
          className={cn('relative grid w-11 place-items-center overflow-hidden rounded-md', face)}
        >
          <span className="transition-transform duration-300 ease-out group-hover:translate-x-8 group-hover:-translate-y-8">
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </span>
          <span className="absolute inset-0 grid -translate-x-8 translate-y-8 place-items-center transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0">
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </span>
        </span>
      </Link>
    </Magnetic>
  )
}
