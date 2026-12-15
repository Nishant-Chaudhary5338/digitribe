'use client'

import { motion } from 'motion/react'
import dynamic from 'next/dynamic'
import { X } from 'lucide-react'
import { DigiFace } from '@/components/mascot/digi-face'
import { ChatMessages } from './chat-messages'
import { ChatInput } from './chat-input'
import { useDigiChat } from './use-digi-chat'

// Digi's rig, styles and artwork load after the window opens, never on first paint.
const DigiStage = dynamic(() => import('@/components/mascot/digi-stage').then((m) => m.DigiStage), {
  ssr: false,
  loading: () => <div className="bg-bg-2 h-52" aria-hidden="true" />,
})

type Props = {
  onClose: () => void
}

export function ChatWindow({ onClose }: Props) {
  const { messages, status, error, send, setDigi, onTyping } = useDigiChat()
  const isStreaming = status === 'streaming'
  const isWaiting = status === 'submitted'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.96 }}
      transition={{ type: 'spring', damping: 26, stiffness: 380 }}
      className="border-line bg-surface flex h-[min(40rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[var(--radius-xl)] border shadow-2xl"
      aria-label="Chat with Digi"
      role="dialog"
    >
      <div className="border-line flex items-center gap-3 border-b px-4 py-3">
        <DigiFace className="h-8 w-8 shrink-0" />
        <div className="flex-1">
          <p className="text-ink text-sm font-semibold">Digi</p>
          <p className="text-mute text-[13px]">Digitribe’s owl. Small questions welcome.</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-mute hover:bg-bg-2 hover:text-ink flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
          aria-label="Close chat"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <DigiStage onReady={setDigi} />

      <ChatMessages
        messages={messages}
        isLoading={isStreaming}
        isWaiting={isWaiting}
        hasError={error}
        onQuickAsk={send}
      />

      <ChatInput isLoading={isStreaming || isWaiting} onSend={send} onTyping={onTyping} />
    </motion.div>
  )
}
