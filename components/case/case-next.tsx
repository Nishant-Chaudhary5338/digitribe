import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Container, Label, Section } from '@/components/site/section'
import type { CaseStudy } from '@/lib/content/cases'

export function CaseNext({ next }: { next: CaseStudy }) {
  return (
    <Section depth={5} label="Next case" className="py-16">
      <Container>
        <Link href={`/work/${next.slug}`} className="group block" data-reveal>
          <Label>Next case</Label>
          <p className="text-[length:var(--display-sm)] leading-[1] tracking-[-0.04em]">
            <span className="block font-normal">{next.headline[0]}</span>
            <span className="block font-bold">{next.headline[1]}</span>
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
            {next.client}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </span>
        </Link>
      </Container>
    </Section>
  )
}
