'use client'

import { useSyncExternalStore } from 'react'
import { cn } from '@/lib/utils/cn'

type Mode = 'light' | 'dark'

function read(): Mode {
  return document.documentElement.getAttribute('data-mode') === 'dark' ? 'dark' : 'light'
}
function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb)
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] })
  return () => obs.disconnect()
}

export function ModeSwitch({ className }: { className?: string }) {
  const mode = useSyncExternalStore(subscribe, read, () => 'light' as Mode)
  const next: Mode = mode === 'dark' ? 'light' : 'dark'

  function toggle() {
    document.documentElement.setAttribute('data-mode', next)
    try {
      localStorage.setItem('dt-mode', next)
    } catch {
      // Storage can be blocked; the switch still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      className={cn(
        'border-line text-ink hover:bg-bg-2 grid size-10 place-items-center rounded-full border transition-colors',
        className
      )}
    >
      <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
        {mode === 'dark' ? (
          <path
            fill="currentColor"
            d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-15v2m0 16v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2 12h2m16 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ) : (
          <path fill="currentColor" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        )}
      </svg>
    </button>
  )
}
