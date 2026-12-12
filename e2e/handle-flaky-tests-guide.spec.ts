import { test, expect } from '@playwright/test';

test.describe('handle flaky tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/handle-flaky-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Handle flaky tests', 'In the lab', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('fails CI on flaky results', async ({ page }) => {
    await expect(page.locator('article')).toContainText('failOnFlakyTests');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/flaky-tests"]').first()).toBeVisible();
  });
});
