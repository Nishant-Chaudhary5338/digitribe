import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, Geist_Mono, Bricolage_Grotesque } from 'next/font/google'
import './globals.css'
import { ChatWidget } from '@/components/chat/chat-widget'
import { PlausibleScript } from '@/components/analytics/plausible'
import { Ga4Script } from '@/components/analytics/ga4-script'
import { Ga4Client } from '@/components/analytics/ga4-client'
import { Analytics } from '@vercel/analytics/next'
import { CookieBanner } from '@/components/consent/cookie-banner'
import { ModeScript } from '@/components/site/mode-script'
import { RouteMode } from '@/components/site/route-mode'
import { SmoothScroll } from '@/components/site/smooth-scroll'
import { organizationSchema } from '@/lib/schema/organization'
import { SITE_URL } from '@/lib/utils/constants'

const instrument = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Digitribe: websites, stores and growth for brands online',
    template: '%s | Digitribe',
  },
  description:
    'We design and build websites and online stores, then run the ads, search and AI that bring buyers. One senior team. Book a free 15-minute audit.',
  openGraph: { siteName: 'Digitribe', locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0d0e' },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = organizationSchema()

  return (
    <html
      lang="en"
      data-mode="light"
      suppressHydrationWarning
      className={`${instrument.variable} ${bricolage.variable} ${geistMono.variable} h-full`}
    >
      <head>
        <ModeScript />
      </head>
      <body className="flex min-h-full flex-col">
        <RouteMode />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Ga4Script />
        <PlausibleScript />
        <Ga4Client />
        <Analytics />
        <SmoothScroll />
        {children}
        <CookieBanner />
        <ChatWidget />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </body>
    </html>
  )
}
