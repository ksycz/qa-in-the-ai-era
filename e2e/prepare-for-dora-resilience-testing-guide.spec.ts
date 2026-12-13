import { test, expect } from '@playwright/test';

test.describe('prepare for DORA resilience testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/prepare-for-dora-resilience-testing');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Map your tests to DORA', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('maps tests to Article 25 and names the lab gaps', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('Article 25(1)');
    await expect(article).toContainText('no performance or load tests, no scenario-based tests, no TLPT and no disaster recovery tests');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/dora-for-testers"]').first()).toBeVisible();
  });
});
