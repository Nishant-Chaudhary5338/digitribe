import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { breadcrumbSchema } from '@/lib/schema/breadcrumb'
import { CASES, getCase } from '@/lib/content/cases'
import { SITE_URL } from '@/lib/utils/constants'
import { FinalCall } from '@/components/home/faq-and-cta'
import { CaseHero } from '@/components/case/case-hero'
import { CaseSummary } from '@/components/case/case-summary'
import { CaseChallenge, CaseSteps } from '@/components/case/case-story'
import { CaseGallery } from '@/components/case/case-gallery'
import { CaseNext } from '@/components/case/case-next'

export const dynamicParams = false

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return CASES.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const c = getCase(slug)
  if (!c) return {}
  return generatePageMetadata({
    title: `${c.client} ${c.category.toLowerCase()} | Digitribe case study`,
    description: c.summary,
    path: `/work/${c.slug}`,
  })
}

export default async function CasePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const c = getCase(slug)
  if (!c) notFound()

  const idx = CASES.findIndex((x) => x.slug === c.slug)
  const next = CASES[(idx + 1) % CASES.length] ?? c
  const wide = c.gallery.filter((g) => !g.phone)
  const inline = wide.slice(0, Math.floor(c.steps.length / 2))
  const rest = c.gallery.filter((g) => !inline.includes(g))

  const url = `${SITE_URL}/work/${c.slug}`
  const schema = [
    breadcrumbSchema([
      { label: 'Home', href: '/' },
      { label: 'Work', href: '/#work' },
      { label: c.client, href: `/work/${c.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: `${c.client}: ${c.category}`,
      description: c.summary,
      url,
      ...(c.year ? { dateCreated: c.year } : {}),
      ...(c.cover ? { image: `${SITE_URL}${c.cover.src}` } : {}),
      creator: { '@type': 'Organization', name: 'Digitribe', url: SITE_URL },
      keywords: c.services.join(', '),
    },
  ]

  return (
    <>
      <CaseHero c={c} />
      <CaseSummary c={c} />
      <CaseChallenge c={c} />
      <CaseSteps c={c} inline={inline} />
      <CaseGallery shots={rest} />
      <CaseNext next={next} />
      <FinalCall />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  )
}
