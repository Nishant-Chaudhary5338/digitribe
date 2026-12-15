// [TODO: lawyer review before launch]
import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { LegalLayout, LegalSection, type TocItem } from '@/components/pages/legal-layout'

export const metadata: Metadata = generatePageMetadata({
  title: 'Terms of Service',
  description: 'Digitribe terms of service. Fixed-scope engagements, 50/50 milestone payments, and clear IP transfer terms.',
  path: '/terms',
  noindex: false,
})

const LAST_UPDATED = 'May 2026'

const TOC: TocItem[] = [
  { id: 'acceptance-of-terms', title: '1. Acceptance of terms' },
  { id: 'description-of-services', title: '2. Description of services' },
  { id: 'payment-terms', title: '3. Payment terms' },
  { id: 'out-of-scope-work', title: '4. Out-of-scope work' },
  { id: 'intellectual-property', title: '5. Intellectual property' },
  { id: 'client-responsibilities', title: '6. Client responsibilities' },
  { id: 'limitation-of-liability', title: '7. Limitation of liability' },
  { id: 'termination', title: '8. Termination' },
  { id: 'confidentiality', title: '9. Confidentiality' },
  { id: 'governing-law', title: '10. Governing law' },
  { id: 'contact', title: '11. Contact' },
]

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated={LAST_UPDATED} toc={TOC}>
      <LegalSection id="acceptance-of-terms" title="1. Acceptance of terms">
        <p>
          By engaging Digitribe for any service — whether through our website, email, or verbal agreement — you confirm that you have read, understood, and agreed to these Terms of Service. If you do not agree to these terms, do not proceed with an engagement.
        </p>
      
      </LegalSection>
      <LegalSection id="description-of-services" title="2. Description of services">
        <p>
          Digitribe provides digital services including, but not limited to: website design and development, Shopify builds, paid advertising management (Meta, Google), SEO audits, content strategy, and design sprints.
        </p>
        <p>
          Each engagement is governed by a written Statement of Work (SOW) or project brief that defines the scope, deliverables, timeline, and price. The SOW takes precedence over these general terms in the event of any conflict.
        </p>
      
      </LegalSection>
      <LegalSection id="payment-terms" title="3. Payment terms">
        <p>
          All engagements follow a <strong>50/50 milestone payment structure</strong> unless otherwise agreed in writing:
        </p>
        <ul>
          <li>
            <strong>50% on kickoff:</strong> due before work begins. Work does not start until receipt of payment.
          </li>
          <li>
            <strong>50% on delivery:</strong> due when final deliverables are handed over or launched, whichever comes first.
          </li>
        </ul>
        <p>
          For ongoing monthly retainer services (e.g., Meta Ads, Google Ads, Content Calendar), the monthly fee is due at the start of each billing period.
        </p>
        <p>
          Invoices are due within 7 calendar days of issuance. Late payments beyond 14 days may result in a pause of active work until the outstanding balance is cleared.
        </p>
      
      </LegalSection>
      <LegalSection id="out-of-scope-work" title="4. Out-of-scope work">
        <p>
          If a client requests work that falls outside the agreed scope, Digitribe will provide a written change request including the additional cost and timeline impact before proceeding. No out-of-scope work will be billed without prior written approval from the client.
        </p>
      
      </LegalSection>
      <LegalSection id="intellectual-property" title="5. Intellectual property">
        <p>
          Upon receipt of final payment, the client receives full ownership of all final deliverables produced under the engagement, including design files, source code, and content assets.
        </p>
        <p>
          Digitribe retains the right to display completed work in our portfolio and case studies unless the client requests otherwise in writing prior to project kickoff.
        </p>
        <p>
          Any third-party assets (stock photography, fonts, plugins, libraries) incorporated into deliverables remain subject to their respective third-party licenses. It is the client&apos;s responsibility to maintain appropriate licenses after handoff.
        </p>
      
      </LegalSection>
      <LegalSection id="client-responsibilities" title="6. Client responsibilities">
        <p>
          The client agrees to:
        </p>
        <ul>
          <li>Provide content, assets, and feedback within agreed timelines.</li>
          <li>Designate a primary point of contact with authority to approve deliverables.</li>
          <li>Not hold Digitribe responsible for delays caused by the client&apos;s failure to deliver materials on time.</li>
        </ul>
      
      </LegalSection>
      <LegalSection id="limitation-of-liability" title="7. Limitation of liability">
        <p>
          Digitribe&apos;s total liability for any claim arising out of or related to an engagement is limited to the total fees paid by the client for that engagement.
        </p>
        <p>
          Digitribe is not liable for indirect, incidental, consequential, or punitive damages — including lost revenue, lost data, or lost business opportunities — arising from our services or any delay in delivery.
        </p>
      
      </LegalSection>
      <LegalSection id="termination" title="8. Termination">
        <p>
          Either party may terminate an engagement with 14 days written notice. Upon termination, the client is responsible for payment of all work completed to date. Digitribe will deliver all work-in-progress materials at the time of termination. The 50% kickoff payment is non-refundable if work has commenced.
        </p>
      
      </LegalSection>
      <LegalSection id="confidentiality" title="9. Confidentiality">
        <p>
          Both parties agree to keep confidential any non-public information shared during the engagement. This includes business strategies, customer data, financial information, and technical specifications. Digitribe will sign a mutual NDA upon request before any sensitive information is shared.
        </p>
      
      </LegalSection>
      <LegalSection id="governing-law" title="10. Governing law">
        <p>
          These terms are governed by the laws of India. Any disputes arising from these terms or a related engagement will be resolved through binding arbitration in Delhi, India, unless both parties agree to an alternative resolution mechanism in writing.
        </p>
      
      </LegalSection>
      <LegalSection id="contact" title="11. Contact">
        <p>
          For questions about these terms, contact us at{' '}
          <a href="mailto:hello@digitribe.world">
            hello@digitribe.world
          </a>.
        </p>
      
      </LegalSection>
    </LegalLayout>
  )
}
