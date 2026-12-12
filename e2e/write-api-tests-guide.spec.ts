import { test, expect } from '@playwright/test';

test.describe('write API tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-api-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Steps', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('has a wrong-user case and a schema check', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('another customer cannot read the order');
    await expect(article).toContainText('matchesSchema');
  });

  test('links back to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/api-testing"]').first()).toBeVisible();
  });
});
