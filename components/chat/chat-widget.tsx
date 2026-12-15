'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import dynamic from 'next/dynamic'
import { DigiFace } from '@/components/mascot/digi-face'
import { DIGI_ACCENT } from '@/components/mascot/digi.types'

// The chat UI pulls in the AI SDK, Digi's rig and its schemas; load it only when someone opens the chat.
const ChatWindow = dynamic(() => import('./chat-window').then((m) => m.ChatWindow), {
  ssr: false,
})

export function ChatWidget() {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="fixed right-6 z-50 flex flex-col items-end gap-4 transition-[bottom] duration-300 motion-reduce:transition-none"
      // The cookie banner publishes its height so the launcher never sits underneath it.
      style={{ bottom: 'calc(1.5rem + var(--cookie-banner-h, 0px))' }}
    >
      <AnimatePresence>{open && <ChatWindow onClose={() => setOpen(false)} />}</AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onPointerEnter={() => void import('./chat-window')}
        onFocus={() => void import('./chat-window')}
        aria-label={open ? 'Close chat' : 'Chat with Digi'}
        aria-expanded={open}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg"
        style={{ backgroundColor: DIGI_ACCENT }}
      >
        {!open && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full opacity-30 motion-safe:animate-ping"
            style={{ backgroundColor: DIGI_ACCENT }}
          />
        )}
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <DigiFace className="h-10 w-10" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
