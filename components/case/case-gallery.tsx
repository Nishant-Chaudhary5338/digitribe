'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import Image from 'next/image'
import { Container, Headline, Label, Section } from '@/components/site/section'
import type { CaseStudy } from '@/lib/content/cases'
import { cn } from '@/lib/utils/cn'

const ARROW =
  'grid size-11 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-aqua hover:text-night'

export function CaseGallery({ shots }: { shots: CaseStudy['gallery'] }) {
  const track = useRef<HTMLDivElement>(null)
  if (shots.length === 0) return null

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      scrollBy(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      scrollBy(-1)
    }
  }

  return (
    <Section depth={1} label="Gallery">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <div data-reveal>
            <Label>Gallery</Label>
            <Headline light="More from" bold="the build." />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous screens"
              onClick={() => scrollBy(-1)}
              className={ARROW}
            >
              <ArrowLeft aria-hidden="true" className="size-[1em]" />
            </button>
            <button
              type="button"
              aria-label="Next screens"
              onClick={() => scrollBy(1)}
              className={ARROW}
            >
              <ArrowRight aria-hidden="true" className="size-[1em]" />
            </button>
          </div>
        </div>
        <div
          ref={track}
          role="region"
          aria-label="Project screens, use the arrow keys to scroll"
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="mt-10 flex snap-x snap-mandatory [scrollbar-width:thin] items-center gap-5 overflow-x-auto pb-4"
        >
          {shots.map((s) => (
            <figure
              key={s.src}
              className={cn(
                'border-line relative shrink-0 snap-start overflow-hidden rounded-[var(--radius-lg)] border',
                s.phone
                  ? 'aspect-[9/19] w-[220px] sm:w-[260px]'
                  : 'aspect-[16/10] w-[85vw] sm:w-[620px]'
              )}
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes={s.phone ? '260px' : '(min-width: 640px) 620px, 85vw'}
                className="object-cover object-top"
              />
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  )
}
