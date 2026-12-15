/**
 * /store/checkout/success, post-Polar landing. The webhook (source of truth)
 * emails the access link / license; we tell the buyer to check their inbox.
 * Theme + nav come from the (store) layout.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, MailCheck } from 'lucide-react'
import { notFound } from 'next/navigation'
import { storeIsLive } from '../../../../../lib/store/launch'

export const metadata: Metadata = {
  title: 'Payment received',
  robots: { index: false, follow: false },
}

export default function CheckoutSuccessPage() {
  if (!storeIsLive()) notFound()
  return (
    <main className="mx-auto flex max-w-lg flex-col items-center px-7 py-24 text-center">
      <span className="mb-6 flex size-14 items-center justify-center rounded-full bg-[var(--color-accent-soft)]">
        <MailCheck className="size-7 text-[var(--color-accent-text)]" aria-hidden />
      </span>
      <h1 className="text-2xl font-extrabold tracking-[-0.025em] text-[var(--color-text-primary)]">
        Payment received, you’re all set
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-text-muted)]">
        We’ve emailed your access link (or license key + download). It works for 30 days so you can
        re-run and re-download your result. Check your inbox, and your spam folder, just in case.
      </p>
      <p className="mt-6 font-mono text-[12px] text-[var(--color-text-faint)]">
        Didn’t get it within a minute? Contact us and we’ll resend it.
      </p>
      <Link
        href="/store"
        className="mt-8 inline-flex items-center gap-2 font-mono text-[13px] text-[var(--color-accent-text)] hover:underline"
      >
        <ArrowLeft aria-hidden="true" className="size-4" /> Back to the store
      </Link>
    </main>
  )
}
