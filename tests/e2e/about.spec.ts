import { test, expect } from '@playwright/test'

test.describe('About page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/about')
    await page.waitForLoadState('networkidle')
  })

  test('page renders with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/about/i)
  })

  test('H1 is present on the page', async ({ page }) => {
    const h1 = page.locator('h1').first()
    await expect(h1).toBeVisible()
  })

  test('does not show a personal name', async ({ page }) => {
    await expect(page.locator('main')).not.toContainText(/nishant/i)
  })

  test('"What we don\'t do" / "not for everyone" section is present', async ({ page }) => {
    const section = page
      .locator('section')
      .filter({ hasText: /not for everyone|don't do|don't take/i })
      .first()
    await expect(section).toBeVisible()
  })

  test('"What we don\'t do" section lists at least 3 items', async ({ page }) => {
    const section = page
      .locator('section')
      .filter({ hasText: /not for everyone|don't do|don't take/i })
      .first()
    const items = section.locator('li')
    const count = await items.count()
    expect(count).toBeGreaterThanOrEqual(3)
  })

  test('principles section is present', async ({ page }) => {
    await expect(page.locator('section[aria-label="Principles"]')).toBeVisible()
  })

  test('audit CTA link is present', async ({ page }) => {
    const auditLink = page.locator('a[href="/audit"]').first()
    await expect(auditLink).toBeVisible()
  })
})
