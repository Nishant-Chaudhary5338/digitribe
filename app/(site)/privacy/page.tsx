// [TODO: lawyer review before launch]
import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo/metadata'
import { LegalLayout, LegalSection, type TocItem } from '@/components/pages/legal-layout'

export const metadata: Metadata = generatePageMetadata({
  title: 'Privacy Policy',
  description: 'Digitribe privacy policy. How we collect, use, and protect your data under GDPR.',
  path: '/privacy',
  noindex: false,
})

const LAST_UPDATED = 'May 2026'

const TOC: TocItem[] = [
  { id: 'who-we-are', title: 'Who we are' },
  { id: 'data-we-collect', title: 'Data we collect' },
  { id: 'how-we-use-your-data', title: 'How we use your data' },
  { id: 'third-party-services', title: 'Third-party services' },
  { id: 'cookies', title: 'Cookies' },
  { id: 'data-retention', title: 'Data retention' },
  { id: 'your-rights-under-gdpr', title: 'Your rights under GDPR' },
  { id: 'contact', title: 'Contact' },
]

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated={LAST_UPDATED} toc={TOC}>
      <LegalSection id="who-we-are" title="Who we are">
        <p>
          Digitribe (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is a digital agency operating under the domain{' '}
          <strong>digitribe.world</strong>. Our contact email is{' '}
          <a href="mailto:hello@digitribe.world">
            hello@digitribe.world
          </a>.
        </p>
      
      </LegalSection>
      <LegalSection id="data-we-collect" title="Data we collect">
        <p>
          We collect the minimum data needed to operate our service and respond to inquiries.
        </p>
        <ul>
          <li>
            <strong>Contact form submissions:</strong> name, email address, company name, and your message. Stored securely and used only to respond to you.
          </li>
          <li>
            <strong>Audit booking data:</strong> name, email, and any context you provide via Cal.com at the time of booking.
          </li>
          <li>
            <strong>Usage analytics:</strong> page views, referrer, device type, and country — collected in aggregate, anonymously via Plausible Analytics. No cookies involved. No personal identifiers.
          </li>
        </ul>
      
      </LegalSection>
      <LegalSection id="how-we-use-your-data" title="How we use your data">
        <ul>
          <li>To respond to your inquiry or project brief.</li>
          <li>To schedule and run your audit session.</li>
          <li>To understand how visitors use our website (aggregate, non-personal).</li>
          <li>We do not sell, share, or rent your personal data to any third party.</li>
          <li>We do not use your data to build advertising profiles or re-target you.</li>
        </ul>
      
      </LegalSection>
      <LegalSection id="third-party-services" title="Third-party services">
        <p>
          We use the following third-party services to run this site. Each has its own privacy policy.
        </p>
        <ul>
          <li>
            <strong>Cal.com</strong> — scheduling for audit calls. Data is processed by Cal.com, Inc. See{' '}
            <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">
              cal.com/privacy
            </a>.
          </li>
          <li>
            <strong>Plausible Analytics</strong> — privacy-first, cookieless analytics. GDPR-compliant by design. See{' '}
            <a href="https://plausible.io/privacy" target="_blank" rel="noopener noreferrer">
              plausible.io/privacy
            </a>.
          </li>
          <li>
            <strong>Resend</strong> — transactional email delivery for form submissions. See{' '}
            <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
              resend.com/legal/privacy-policy
            </a>.
          </li>
          <li>
            <strong>Vercel</strong> — website hosting and edge functions. See{' '}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
              vercel.com/legal/privacy-policy
            </a>.
          </li>
        </ul>
      
      </LegalSection>
      <LegalSection id="cookies" title="Cookies">
        <p>
          Our analytics tool (Plausible) is cookieless. We do not set tracking cookies. If you opt in to our cookie consent banner, we may store a small preference token in your browser&apos;s localStorage to remember your choice. No advertising or profiling cookies are used.
        </p>
      
      </LegalSection>
      <LegalSection id="data-retention" title="Data retention">
        <p>
          Contact form submissions are retained for up to 12 months from the date of submission, after which they are deleted. Audit booking data is managed by Cal.com under their retention policy. Aggregate analytics data has no personal identifiers and is retained indefinitely.
        </p>
      
      </LegalSection>
      <LegalSection id="your-rights-under-gdpr" title="Your rights under GDPR">
        <p>
          If you are located in the EU or UK, you have the following rights regarding your personal data:
        </p>
        <ul>
          <li>
            <strong>Right to access:</strong> request a copy of the personal data we hold about you.
          </li>
          <li>
            <strong>Right to erasure:</strong> request deletion of your personal data (&quot;right to be forgotten&quot;).
          </li>
          <li>
            <strong>Right to rectification:</strong> request correction of inaccurate data.
          </li>
          <li>
            <strong>Right to restriction:</strong> request that we limit how we process your data.
          </li>
          <li>
            <strong>Right to data portability:</strong> request your data in a structured, machine-readable format.
          </li>
          <li>
            <strong>Right to object:</strong> object to our processing your data for direct marketing.
          </li>
        </ul>
        <p>
          To exercise any of these rights, email us at{' '}
          <a href="mailto:hello@digitribe.world">
            hello@digitribe.world
          </a>. We will respond within 30 days.
        </p>
      
      </LegalSection>
      <LegalSection id="contact" title="Contact">
        <p>
          For any privacy-related questions or requests, contact us at{' '}
          <a href="mailto:hello@digitribe.world">
            hello@digitribe.world
          </a>.
        </p>
      
      </LegalSection>
    </LegalLayout>
  )
}
