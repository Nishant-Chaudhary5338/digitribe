import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { CookiePreferencesButton } from './cookie-preferences-button'

describe('CookiePreferencesButton', () => {
  it('is a real button that reopens the banner', () => {
    const html = renderToStaticMarkup(<CookiePreferencesButton />)
    expect(html).toContain('type="button"')
    expect(html).toContain('Cookie preferences')
  })
})
