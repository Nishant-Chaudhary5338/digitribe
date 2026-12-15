'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport, type UIMessage } from 'ai'
import { classify, detectTopic, propFor } from '@/components/mascot/brain'
import type { DigiHandle } from '@/components/mascot/digi-stage'

export const BOOKING_SIGNAL = '[BOOKING_CARD]'

const SAVED_WORDS = 'Thank you. I’ve passed your details to the team.'
const CARD_WORDS = 'Pick a time that suits you. I’ll be cheering.'

type SavedPart = { type: string; state?: string }

function hasSavedLead(message: UIMessage): boolean {
  return message.parts.some((p) => {
    const part = p as SavedPart
    return part.type === 'tool-saveLead' && part.state === 'output-available'
  })
}

function textOf(message: UIMessage): string {
  return message.parts.map((p) => (p.type === 'text' ? p.text : '')).join('')
}

/** Chat state plus Digi's reactions. Local answers never reach /api/chat; everything else does. */
export function useDigiChat() {
  const [transport] = useState(() => new DefaultChatTransport({ api: '/api/chat' }))
  const digi = useRef<DigiHandle | null>(null)
  const celebrated = useRef(new Set<string>())
  const [error, setError] = useState(false)
  const { messages, sendMessage, setMessages, status } = useChat({
    transport,
    onError: () => {
      setError(true)
      digi.current?.react('confused', 'Hmm, that did not go through. Please try again.')
    },
  })

  const setDigi = useCallback((handle: DigiHandle | null) => {
    digi.current = handle
  }, [])

  const previous = useRef(status)
  useEffect(() => {
    if (status === 'submitted' || status === 'streaming') digi.current?.react('thinking')
    if (status === 'ready' && previous.current !== 'ready') digi.current?.react('happy')
    previous.current = status
  }, [status])

  useEffect(() => {
    for (const m of messages) {
      if (m.role !== 'assistant' || celebrated.current.has(m.id)) continue
      if (hasSavedLead(m)) {
        celebrated.current.add(m.id)
        digi.current?.celebrate(SAVED_WORDS)
      } else if (status === 'ready' && textOf(m).includes(BOOKING_SIGNAL)) {
        celebrated.current.add(m.id)
        digi.current?.celebrate(CARD_WORDS)
      }
    }
  }, [messages, status])

  const send = useCallback(
    (text: string) => {
      setError(false)
      const local = classify(text)
      if (local.reply) {
        const stamp = Date.now()
        const reply = local.showBookingCard ? `${local.reply}\n${BOOKING_SIGNAL}` : local.reply
        setMessages((prev) => [
          ...prev,
          { id: `u-${stamp}`, role: 'user', parts: [{ type: 'text', text }] },
          { id: `digi-${stamp}`, role: 'assistant', parts: [{ type: 'text', text: reply }] },
        ])
        digi.current?.react(local.mood)
        digi.current?.showProp(propFor(local.intent))
        return
      }
      const topic = detectTopic(text)
      digi.current?.showProp(topic === 'joke' ? null : topic)
      void sendMessage({ text })
    },
    [sendMessage, setMessages]
  )

  return { messages, status, error, send, setDigi, onTyping: () => digi.current?.typing() }
}
