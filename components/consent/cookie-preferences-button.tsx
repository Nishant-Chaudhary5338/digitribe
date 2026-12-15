'use client'

export function CookiePreferencesButton() {
  return (
    <button
      type="button"
      className="cursor-pointer text-xs text-inherit underline-offset-4 transition-colors hover:text-white hover:underline"
      onClick={() => {
        window.dispatchEvent(new CustomEvent('open-cookie-banner'))
      }}
    >
      Cookie preferences
    </button>
  )
}
