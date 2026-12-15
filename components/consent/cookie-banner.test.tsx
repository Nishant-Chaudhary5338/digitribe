import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { CookieBanner } from './cookie-banner'

describe('CookieBanner', () => {
  it('renders nothing until the consent cookie has been checked on the client', () => {
    expect(renderToStaticMarkup(<CookieBanner />)).toBe('')
  })
})
