import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { ContactBrief, ContactWays, ContactWhere } from '@/components/pages/contact-sections'

export const metadata: Metadata = generatePageMetadata({
  title: 'Contact us',
  description:
    'Book a free audit, send a project brief or just say hello. We reply within one business day.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <ContactWays />
      <ContactBrief />
      <ContactWhere />
    </>
  )
}
