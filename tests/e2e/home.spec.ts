import { test, expect } from '@playwright/test'

test.describe('Home (/)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('page renders with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Digitribe/i)
  })

  test('H1 contains "conversions"', async ({ page }) => {
    const h1 = page.locator('h1').first()
    await expect(h1).toBeVisible()
    await expect(h1).toContainText(/conversions/i)
  })

  test('primary CTA links to /audit', async ({ page }) => {
    const cta = page.locator('a[href="/audit"]').first()
    await expect(cta).toBeVisible()
  })

  test('home page is always in night mode', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark')
  })

  test('services reel section is present', async ({ page }) => {
    await expect(page.locator('section[aria-label="Services"]')).toBeAttached()
  })
})

test.describe('Retired variant routes', () => {
  for (const [from, to] of [
    ['/dtc', '/'],
    ['/dtc/services', '/services'],
  ] as const) {
    test(`${from} redirects to ${to}`, async ({ page }) => {
      await page.goto(from)
      await expect(page).toHaveURL(to)
    })
  }

  for (const path of ['/saas', '/saas/audit']) {
    test(`${path} is gone (404)`, async ({ request }) => {
      const res = await request.get(path, { maxRedirects: 0 })
      expect(res.status()).toBe(404)
    })
  }
})
