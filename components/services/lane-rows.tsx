import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Container, Headline, Label, Section, type Depth } from '@/components/site/section'
import { LANE_META, type Lane } from '@/lib/content/services'
import { cn } from '@/lib/utils/cn'
import { priceText, timelineText } from './format'
import type { Service } from '@/lib/data/services'

export interface LaneRow {
  name: string
  oneLiner: string
  price: string
  timeline?: string
  href?: string
}

export function toRow(s: Service): LaneRow {
  return {
    name: s.name,
    oneLiner: s.oneLiner,
    price: priceText(s),
    timeline: timelineText(s.timeline),
    href: `/services/${s.slug}`,
  }
}

const ROW =
  'border-line grid items-center gap-x-8 gap-y-2 border-t py-7 md:grid-cols-[1.3fr_1fr_2.5rem]'

function RowBody({ row }: { row: LaneRow }) {
  return (
    <>
      <span>
        <span className="text-ink block text-xl font-bold tracking-[-0.02em]">{row.name}</span>
        <span className="mt-1 block max-w-[52ch]">{row.oneLiner}</span>
      </span>
      <span className="font-mono text-sm">
        {row.price}
        {row.timeline ? <span className="block opacity-80">{row.timeline}</span> : null}
      </span>
      <span
        aria-hidden="true"
        className="border-line grid size-10 place-items-center rounded-full border text-lg transition-transform group-hover:translate-x-1 md:justify-self-end"
      >
        {row.href ? <ArrowRight aria-hidden="true" className="size-4" /> : null}
      </span>
    </>
  )
}

export function LaneSection({ lane, rows, depth }: { lane: Lane; rows: LaneRow[]; depth: Depth }) {
  const meta = LANE_META[lane]
  return (
    <Section depth={depth} id={meta.id} label={meta.label}>
      <Container>
        <div data-reveal>
          <Label>{meta.label}</Label>
          <Headline light={meta.light} bold={meta.bold} />
        </div>
        <ul className="border-line mt-12 border-b" data-reveal>
          {rows.map((row) => (
            <li key={row.name}>
              {row.href ? (
                <Link
                  href={row.href}
                  className={cn(
                    ROW,
                    'group hover:bg-[color-mix(in_oklab,currentColor_5%,transparent)]'
                  )}
                >
                  <RowBody row={row} />
                </Link>
              ) : (
                <div className={ROW}>
                  <RowBody row={row} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
