import { test, expect } from '@playwright/test';

test.describe('DORA for testers guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/dora-for-testers');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('gives the date DORA applies from and the TLPT frequency', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('17 January 2025');
    await expect(article).toContainText('at least every 3 years');
  });

  test('says it is not legal advice', async ({ page }) => {
    await expect(page.locator('article')).toContainText('not legal advice');
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/prepare-for-dora-resilience-testing"]').first()).toBeVisible();
  });
});
