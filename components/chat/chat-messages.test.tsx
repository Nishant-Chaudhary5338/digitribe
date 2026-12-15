import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import type { UIMessage } from 'ai'
import { ChatMessages, getTextFromMessage } from './chat-messages'

const text = (id: string, role: 'user' | 'assistant', value: string): UIMessage => ({
  id,
  role,
  parts: [{ type: 'text', text: value }],
})

describe('getTextFromMessage', () => {
  it('joins text parts and ignores tool parts', () => {
    const message = {
      id: '1',
      role: 'assistant',
      parts: [
        { type: 'text', text: 'Hello ' },
        { type: 'step-start' },
        { type: 'text', text: 'there' },
      ],
    } as UIMessage
    expect(getTextFromMessage(message)).toBe('Hello there')
  })
})

describe('ChatMessages', () => {
  it('offers quick questions on an empty chat', () => {
    const html = renderToStaticMarkup(
      <ChatMessages messages={[]} isLoading={false} isWaiting={false} onQuickAsk={() => undefined} />
    )
    expect(html).toContain('Book a free audit')
    expect(html).toContain('How does pricing work?')
  })

  it('renders the booking card and hides the signal text', () => {
    const html = renderToStaticMarkup(
      <ChatMessages
        messages={[text('a', 'assistant', 'Pick a time.\n[BOOKING_CARD]')]}
        isLoading={false}
        isWaiting={false}
      />
    )
    expect(html).toContain('Book free audit')
    expect(html).not.toContain('BOOKING_CARD')
  })

  it('announces errors without hiding the conversation', () => {
    const html = renderToStaticMarkup(
      <ChatMessages messages={[text('u', 'user', 'Hi')]} isLoading={false} isWaiting={false} hasError />
    )
    expect(html).toContain('role="alert"')
    expect(html).toContain('Hi')
  })
})
