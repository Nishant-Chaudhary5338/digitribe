'use client'

import { useEffect, useState } from 'react'
import { CAL_URL } from '@/lib/utils/constants'

type PlausibleWindow = Window & { plausible?: (event: string) => void }

function trackEvent(name: string): void {
  if (typeof window !== 'undefined') (window as PlausibleWindow).plausible?.(name)
}

export function AuditCalEmbed() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    function handleMessage(event: MessageEvent): void {
      if (
        event.data &&
        typeof event.data === 'object' &&
        'type' in event.data &&
        event.data.type === 'booking-successful'
      ) {
        trackEvent('audit_booking_completed')
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  function handleLoad(): void {
    setLoaded(true)
    trackEvent('audit_calendar_loaded')
  }

  return (
    <div className="bg-surface border-line relative h-[640px] overflow-hidden rounded-[var(--radius-xl)] border shadow-[0_40px_80px_-50px_rgba(12,52,54,0.55)]">
      {!loaded && (
        <div
          role="status"
          className="bg-bg-2 text-mute absolute inset-0 grid animate-pulse place-items-center text-sm"
        >
          Loading calendar...
        </div>
      )}
      <iframe
        src={CAL_URL}
        title="Book a free 15-minute audit with Digitribe"
        onLoad={handleLoad}
        className={`h-full w-full transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
