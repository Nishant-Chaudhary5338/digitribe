import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { AuditHero } from '@/components/pages/audit-hero'
import {
  AuditChecks,
  AuditNotFor,
  AuditSteps,
  AuditWhyFree,
} from '@/components/pages/audit-sections'
import { Faq, FinalCall } from '@/components/home/faq-and-cta'
import { faqPageSchema } from '@/lib/schema/faq-page'
import { auditFaqs } from '@/lib/data/faqs'

export const metadata: Metadata = generatePageMetadata({
  title: 'Free 15-minute website and ads audit',
  description:
    'Book a free 15-minute audit of your site, ads and search. A short, prioritised list of fixes within 24 hours, whether you hire us or not.',
  path: '/audit',
})

export default function AuditPage() {
  return (
    <>
      <AuditHero />
      <AuditChecks />
      <AuditWhyFree />
      <AuditNotFor />
      <AuditSteps />
      <Faq items={auditFaqs} depth={1} />
      <FinalCall />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(auditFaqs)) }}
      />
    </>
  )
}
