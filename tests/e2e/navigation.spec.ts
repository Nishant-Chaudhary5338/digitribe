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

  test('Work link navigates to /work', async ({ page }) => {
    await page.locator('header nav[aria-label="Main"] a[href="/work"]').first().click()
    await expect(page).toHaveURL('/work')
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
    const btn = page.getByRole('button', { name: /^menu$/i })
    await expect(btn).toBeVisible()
  })

  test('mobile drawer opens and shows audit link', async ({ page }) => {
    await page.getByRole('button', { name: /^menu$/i }).click()
    // Wait for the nav menu dialog (distinct from cookie banner dialog)
    await expect(page.locator('nav[aria-label="Mobile"]')).toBeVisible()
    const auditLink = page.locator('#mobile-menu a[href="/audit"]').first()
    await expect(auditLink).toBeVisible()
  })

  test('mobile drawer closes on close button click', async ({ page }) => {
    await page.getByRole('button', { name: /^menu$/i }).click()
    await expect(page.locator('nav[aria-label="Mobile"]')).toBeVisible()
    await page.getByRole('button', { name: /^close$/i }).click()
    await expect(page.locator('nav[aria-label="Mobile"]')).toBeHidden()
  })
})
