import { test, expect } from '@playwright/test'

test.describe('Nav — desktop (1280px)', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('header is visible', async ({ page }) => {
    await expect(page.locator('header').first()).toBeVisible()
  })

  test('Services link navigates to /services', async ({ page }) => {
    await page.click('header a[href="/services"]')
    await expect(page).toHaveURL('/services')
  })

  test('About link navigates to /about', async ({ page }) => {
    await page.click('header a[href="/about"]')
    await expect(page).toHaveURL('/about')
  })

  test('Contact link navigates to /contact', async ({ page }) => {
    await page.click('header a[href="/contact"]')
    await expect(page).toHaveURL('/contact')
  })

  test('"book audit" CTA links to /audit', async ({ page }) => {
    const cta = page.locator('header a[href="/audit"]').first()
    await expect(cta).toBeVisible()
  })
})

test.describe('Nav — mobile (375px)', () => {
  test.use({ viewport: { width: 375, height: 812 } })

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('mobile menu button is visible', async ({ page }) => {
    const btn = page.locator('button[aria-label="Open menu"]').first()
    await expect(btn).toBeVisible()
  })

  test('mobile drawer opens and shows audit link', async ({ page }) => {
    await page.locator('button[aria-label="Open menu"]').first().click()
    // Wait for the nav menu dialog (distinct from cookie banner dialog)
    await page.waitForSelector('[aria-label="Mobile navigation menu"]', { timeout: 3000 })
    const auditLink = page.locator('[aria-label="Mobile navigation menu"] a[href="/audit"]').first()
    await expect(auditLink).toBeVisible()
  })

  test('mobile drawer closes on close button click', async ({ page }) => {
    await page.locator('button[aria-label="Open menu"]').first().click()
    await page.waitForSelector('[aria-label="Mobile navigation menu"]', { timeout: 3000 })
    await page.locator('button[aria-label="Close menu"]').first().click()
    // Nav menu is unmounted from DOM on close
    await page.waitForSelector('[aria-label="Mobile navigation menu"]', { state: 'detached', timeout: 3000 })
  })
})
