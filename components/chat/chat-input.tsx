'use client'

import { Send } from 'lucide-react'
import { useState, useRef } from 'react'

type Props = {
  isLoading: boolean
  onSend: (text: string) => void
  onTyping?: () => void
}

export function ChatInput({ isLoading, onSend, onTyping }: Props) {
  const [input, setInput] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function submit() {
    const text = input.trim()
    if (!text || isLoading) return
    onSend(text)
    setInput('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value)
    onTyping?.()
    const el = textareaRef.current
    if (el) {
      el.style.height = 'auto'
      el.style.height = Math.min(el.scrollHeight, 120) + 'px'
    }
  }

  return (
    <div className="border-line bg-surface flex items-end gap-2 border-t p-3">
      <textarea
        aria-label="Message Digi"
        ref={textareaRef}
        value={input}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Ask Digi anything…"
        rows={1}
        disabled={isLoading}
        className="bg-bg-2 text-ink placeholder:text-mute min-h-9 flex-1 resize-none rounded-lg px-3 py-2 text-sm disabled:opacity-50"
        style={{ lineHeight: '1.5' }}
      />
      <button
        type="button"
        onClick={submit}
        disabled={!input.trim() || isLoading}
        className="bg-aqua text-night flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-opacity hover:opacity-90 disabled:opacity-40"
        aria-label="Send message"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}
