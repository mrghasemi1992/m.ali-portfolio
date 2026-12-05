import { expect, test } from '@playwright/test'

/**
 * Smoke test of the public page. Needs a seeded database (`pnpm seed`) and starts `pnpm dev`
 * automatically (see playwright.config.ts).
 */
test.describe('Home page', () => {
  test('renders the hero and every section', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
    await expect(page.locator('h1')).toBeVisible()

    for (const id of ['work', 'instagram', 'clients', 'videos', 'graphics', 'photo', 'contact']) {
      await expect(page.locator(`#${id}`)).toHaveCount(1)
    }
  })

  test('plays an in-site video in the player dialog', async ({ page }) => {
    await page.goto('/')

    const playable = page.locator('#videos button[aria-haspopup="dialog"]').first()
    await playable.scrollIntoViewIfNeeded()
    await playable.click()

    const player = page.locator('dialog[open]')
    await expect(player).toBeVisible()
    await expect(player.locator('video, iframe')).toHaveCount(1)

    await page.keyboard.press('Escape')
    await expect(page.locator('dialog[open]')).toHaveCount(0)
  })

  test('opens a graphic in the lightbox', async ({ page }) => {
    await page.goto('/')

    await page.locator('#graphics button').first().click()
    await expect(page.locator('dialog[open] h3')).toBeVisible()
  })
})
