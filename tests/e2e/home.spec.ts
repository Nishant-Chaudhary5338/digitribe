import { test, expect } from '@playwright/test'

test.describe('Home (/)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('page renders with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/DTC.*Digitribe|Digitribe.*DTC/i)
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

  test('data-theme is set to studio', async ({ page }) => {
    const themeEl = page.locator('[data-theme="studio"]').first()
    await expect(themeEl).toBeAttached()
  })

  test('trust strip renders its claims', async ({ page }) => {
    await expect(page.locator('text=you talk to the makers').first()).toBeVisible()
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
