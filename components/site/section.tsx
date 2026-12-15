import { cn } from '@/lib/utils/cn'

export type Depth = 0 | 1 | 2 | 3 | 4 | 5

export function Container({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('mx-auto w-full max-w-[1280px] px-[var(--gutter)]', className)}>
      {children}
    </div>
  )
}

/** A full-width band of the Dive. depth 0 = surface, 5 = deepest. */
export function Section({
  depth = 0,
  id,
  className,
  children,
  label,
}: {
  depth?: Depth
  id?: string
  className?: string
  children: React.ReactNode
  label?: string
}) {
  return (
    <section
      id={id}
      data-depth={depth}
      aria-label={label}
      className={cn('relative py-[var(--space-section)]', className)}
    >
      {children}
    </section>
  )
}

export function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'mb-4 font-mono text-xs tracking-[0.06em] text-[var(--band-mute,var(--mute))] uppercase',
        className
      )}
    >
      {children}
    </p>
  )
}

type HeadingTag = 'h1' | 'h2' | 'h3'

/** Light line + bold line, the site's headline voice. */
export function Headline({
  light,
  bold,
  as: Tag = 'h2',
  size = 'md',
  className,
}: {
  light: string
  bold: string
  as?: HeadingTag
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const sizes = {
    sm: 'text-[length:var(--display-sm)]',
    md: 'text-[length:var(--display-md)]',
    lg: 'text-[length:var(--display-lg)]',
  }
  return (
    <Tag
      className={cn(
        'leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-balance',
        sizes[size],
        className
      )}
    >
      <span className="block font-normal">{light}</span>
      <span className="block font-bold">{bold}</span>
    </Tag>
  )
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="hover:border-aqua hover:bg-aqua hover:text-night inline-block rounded-sm border border-[color-mix(in_oklab,currentColor_22%,transparent)] px-2 py-1 font-mono text-xs transition-colors">
      {children}
    </span>
  )
}
