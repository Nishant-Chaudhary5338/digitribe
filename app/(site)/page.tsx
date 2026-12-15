import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { HomeHero } from '@/components/home/hero'
import { HomeWork } from '@/components/home/work'
import { HomeServices, HomeWhy } from '@/components/home/services'
import { HomeAI, HomeProcess } from '@/components/home/ai-and-process'
import { HomeFaq, FinalCall } from '@/components/home/faq-and-cta'
import { faqPageSchema } from '@/lib/schema/faq-page'
import { HOME_FAQS } from '@/lib/content/home'
import { SITE_URL } from '@/lib/utils/constants'

export const metadata: Metadata = generatePageMetadata({
  title: 'Websites, stores and growth for brands that sell online',
  description:
    'We design and build websites and online stores, then run the ads, search and AI that bring buyers. One senior team. Book a free 15-minute audit.',
  path: '',
})

export default function HomePage() {
  const schema = [
    faqPageSchema(HOME_FAQS),
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Digitribe', url: SITE_URL },
  ]
  return (
    <>
      <HomeHero />
      <HomeWork />
      <HomeServices />
      <HomeWhy />
      <HomeAI />
      <HomeProcess />
      <HomeFaq />
      <FinalCall />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  )
}
