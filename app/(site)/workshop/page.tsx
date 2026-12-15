import type { Metadata } from 'next'
import { WorkshopComingSoon } from '@/components/sections/workshop-coming-soon'
import { generatePageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = generatePageMetadata({
  title: 'Workshop',
  description:
    'A hands-on workshop for founders running their own paid ads. Join the waitlist to be first to know when it opens.',
  path: '/workshop',
})

export default function WorkshopPage() {
  return <WorkshopComingSoon />
}
