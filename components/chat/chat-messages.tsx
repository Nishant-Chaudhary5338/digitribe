'use client'

import { useEffect, useRef } from 'react'
import type { UIMessage } from 'ai'
import { DigiFace } from '@/components/mascot/digi-face'
import { BookingCard } from './booking-card'

const BOOKING_SIGNAL = '[BOOKING_CARD]'
const QUICK_ASKS = [
  'How does pricing work?',
  'Book a free audit',
  'What does Digitribe do?',
  'Do you help with AI?',
]

const BUBBLE = 'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm'

export function getTextFromMessage(message: UIMessage): string {
  return message.parts
    .map((p) => (p.type === 'text' ? p.text : ''))
    .join('')
}

function BotAvatar() {
  return (
    <span className="bg-deep mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
      <DigiFace className="h-5 w-5" />
    </span>
  )
}

function MessageBubble({ message, isStreaming }: { message: UIMessage; isStreaming: boolean }) {
  const rawText = getTextFromMessage(message)

  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className={`${BUBBLE} bg-deep rounded-br-sm text-white`}>{rawText}</div>
      </div>
    )
  }

  const hasBookingCard = rawText.includes(BOOKING_SIGNAL)
  const text = rawText.replace(BOOKING_SIGNAL, '').trim()

  return (
    <div className="flex items-start gap-2">
      <BotAvatar />
      <div className="flex-1">
        {text && (
          <div className={`${BUBBLE} bg-bg-2 text-body rounded-tl-sm`}>
            <span className="sr-only">Digi: </span>
            {text}
            {isStreaming && (
              <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-current opacity-60" />
            )}
          </div>
        )}
        {hasBookingCard && <BookingCard />}
      </div>
    </div>
  )
}

function ThinkingDots() {
  return (
    <div className="flex items-start gap-2" role="status" aria-label="Digi is thinking">
      <BotAvatar />
      <div className="bg-bg-2 flex items-center gap-1 rounded-2xl rounded-tl-sm px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="bg-mute h-1.5 w-1.5 rounded-full opacity-60"
            style={{ animation: `bounce 1.2s ${i * 0.2}s infinite ease-in-out` }}
          />
        ))}
      </div>
    </div>
  )
}

type Props = {
  messages: UIMessage[]
  isLoading: boolean
  isWaiting: boolean
  hasError?: boolean
  onQuickAsk?: (text: string) => void
}

export function ChatMessages({ messages, isLoading, isWaiting, hasError, onQuickAsk }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading, isWaiting])

  const visibleMessages = messages.filter((m) => m.role === 'user' || m.role === 'assistant')
  const lastMsg = visibleMessages[visibleMessages.length - 1]

  if (visibleMessages.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 overflow-y-auto p-4 text-center">
        <p className="text-ink text-sm font-semibold">Hi, I’m Digi. What are you working on?</p>
        <p className="text-mute text-[13px]">
          Ask about services and pricing, or book a free audit.
        </p>
        {onQuickAsk && (
          <ul className="flex flex-wrap justify-center gap-2">
            {QUICK_ASKS.map((q) => (
              <li key={q}>
                <button
                  type="button"
                  onClick={() => onQuickAsk(q)}
                  className="border-line bg-surface text-ink hover:border-teal rounded-full border px-3 py-1.5 text-[13px]"
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  return (
    <div
      role="log"
      aria-live="polite"
      aria-label="Conversation with Digi"
      className="flex flex-1 flex-col gap-4 overflow-y-auto p-4"
    >
      {visibleMessages.map((m) => (
        <MessageBubble
          key={m.id}
          message={m}
          isStreaming={isLoading && m.id === lastMsg?.id && m.role === 'assistant'}
        />
      ))}
      {isWaiting && <ThinkingDots />}
      {hasError && (
        <p role="alert" className="text-mute text-[13px]">
          Digi could not answer just now. Please try again in a moment.
        </p>
      )}
      <div ref={bottomRef} />
    </div>
  )
}
