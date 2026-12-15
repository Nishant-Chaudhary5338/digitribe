'use client'

import * as React from 'react'
import { updateGa4Consent } from '@/lib/analytics/ga4-consent'

const COOKIE_NAME = 'digitribe_cookie_consent'
export const BANNER_HEIGHT_VAR = '--cookie-banner-h'
const BUTTON =
  'rounded-md px-4 py-2.5 text-sm font-semibold transition-colors duration-200'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365

function getCookieValue(name: string): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.split('; ').find((row) => row.startsWith(`${name}=`))
  return match ? decodeURIComponent(match.split('=')[1] ?? '') : null
}

function setConsentCookie(value: 'accepted' | 'declined') {
  document.cookie = `${COOKIE_NAME}=${value}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`
}

const listeners = new Set<() => void>()
let reopened = false

function notify() {
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const handleReopen = () => {
    reopened = true
    notify()
  }
  window.addEventListener('open-cookie-banner', handleReopen)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('open-cookie-banner', handleReopen)
  }
}

const getVisible = () => reopened || !getCookieValue(COOKIE_NAME)
const getServerVisible = () => false

export function CookieBanner() {
  const visible = React.useSyncExternalStore(subscribe, getVisible, getServerVisible)
  const bannerRef = React.useRef<HTMLDivElement>(null)

  // Publish the banner height so the chat launcher can sit above it instead of underneath.
  React.useEffect(() => {
    const root = document.documentElement
    const el = bannerRef.current
    if (!visible || !el) return
    const publish = () => root.style.setProperty(BANNER_HEIGHT_VAR, `${el.offsetHeight}px`)
    publish()
    const observer = new ResizeObserver(publish)
    observer.observe(el)
    return () => {
      observer.disconnect()
      root.style.removeProperty(BANNER_HEIGHT_VAR)
    }
  }, [visible])

  const handleChoice = (value: 'accepted' | 'declined') => {
    setConsentCookie(value)
    updateGa4Consent(value === 'accepted')
    reopened = false
    notify()
  }

  if (!visible) return null

  return (
    <div
      ref={bannerRef}
      role="dialog"
      aria-label="Cookie consent"
      className="bg-surface border-line fixed right-0 bottom-0 left-0 z-40 border-t px-5 py-4 sm:px-8"
    >
      <div className="mx-auto flex max-w-[var(--container-max)] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-body max-w-xl text-sm leading-relaxed">
          We use cookies to improve your experience and measure site performance. By clicking
          Accept, you consent to our use of cookies as described in our{' '}
          <a
            href="/privacy"
            className="text-ink hover:text-aqua-text underline underline-offset-2 transition-colors duration-150"
          >
            Privacy Policy
          </a>
          .
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleChoice('declined')}
            className={`${BUTTON} border-line text-ink hover:border-teal border`}
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className={`${BUTTON} bg-aqua text-night hover:bg-[#a6dfe1]`}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
