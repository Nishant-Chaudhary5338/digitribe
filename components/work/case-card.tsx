import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Chip } from '@/components/site/section'
import { CASES } from '@/lib/content/cases'

export function CaseCard({ c, i }: { c: (typeof CASES)[number]; i: number }) {
  return (
    <Link
      href={`/work/${c.slug}`}
      className="group block overflow-hidden rounded-[var(--radius-xl)] text-white shadow-[0_40px_80px_-40px_rgba(12,52,54,0.6)] lg:sticky"
      style={{
        top: `calc(88px + ${i * 24}px)`,
        background: `linear-gradient(140deg, ${c.brand.from}, ${c.brand.to})`,
      }}
    >
      <div className="relative grid min-h-[520px] lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10 flex flex-col justify-end gap-4 p-8 lg:p-12">
          <p className="font-mono text-xs tracking-[0.06em] text-white/75 uppercase">
            {c.client}
            {c.place ? ` · ${c.place}` : ''}
          </p>
          <h3 className="text-[length:var(--display-sm)] leading-[1] tracking-[-0.04em] text-white">
            <span className="block font-normal">{c.headline[0]}</span>
            <span className="block font-bold">{c.headline[1]}</span>
          </h3>
          <p className="max-w-[46ch] text-white/85">{c.summary}</p>
          <div className="flex flex-wrap gap-2">
            {c.services.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
          <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold">
            View the case
            <span className="group-hover:border-aqua group-hover:bg-aqua group-hover:text-night grid size-9 place-items-center rounded-full border border-white/40 transition-all duration-500 group-hover:rotate-45">
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </span>
        </div>
        <div className="relative min-h-[260px] overflow-hidden">
          {c.cover ? (
            <Image
              src={c.cover.src}
              alt={c.cover.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
              <span className="text-[clamp(5rem,14vw,11rem)] leading-none font-bold tracking-[-0.06em] text-white/15">
                {c.client.split(' ')[0]}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
