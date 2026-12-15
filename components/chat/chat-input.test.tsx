import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { ChatInput } from './chat-input'

describe('ChatInput', () => {
  it('labels the field and disables sending while empty', () => {
    const html = renderToStaticMarkup(<ChatInput isLoading={false} onSend={() => undefined} />)
    expect(html).toContain('aria-label="Message Digi"')
    expect(html).toMatch(/<button[^>]*disabled[^>]*aria-label="Send message"/)
  })

  it('locks the field while a reply is on its way', () => {
    const html = renderToStaticMarkup(<ChatInput isLoading onSend={() => undefined} />)
    expect(html).toMatch(/<textarea[^>]*disabled/)
  })
})
