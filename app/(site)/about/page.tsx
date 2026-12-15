import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { PageHero } from '@/components/pages/page-hero'
import {
  AboutCall,
  AboutNotFor,
  AboutPeople,
  AboutPrinciples,
  AboutStory,
} from '@/components/pages/about-sections'

export const metadata: Metadata = generatePageMetadata({
  title: 'About Digitribe | design, build and growth studio',
  description:
    'A senior studio that designs, builds and grows websites and online stores, with no handoffs between teams.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        light="One team for the whole job,"
        bold="on purpose."
        body="Digitribe designs, builds and grows websites and online stores for brands that sell online."
      />
      <AboutStory />
      <AboutPrinciples />
      <AboutPeople />
      <AboutNotFor />
      <AboutCall />
    </>
  )
}
