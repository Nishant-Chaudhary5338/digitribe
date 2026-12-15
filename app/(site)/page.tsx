import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { DiveTrack } from '@/components/dive/dive-track'
import { ServicesReel } from '@/components/home/services-reel'
import { FinalCall } from '@/components/home/faq-and-cta'
import { SITE_URL } from '@/lib/utils/constants'

export const metadata: Metadata = generatePageMetadata({
  title: 'Code, content and conversions for brands that sell online',
  description:
    'We design and build websites and online stores, then run the ads, search and AI that bring buyers. One senior team. Book a free 15-minute audit.',
  path: '',
})

export default function HomePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Digitribe',
    url: SITE_URL,
  }
  return (
    <>
      <DiveTrack />
      <ServicesReel />
      <FinalCall />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  )
}
