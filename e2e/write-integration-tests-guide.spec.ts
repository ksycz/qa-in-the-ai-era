import { test, expect } from '@playwright/test';

test.describe('write integration tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-integration-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Write the test', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('uses a real Postgres and cleans up between tests', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('@testcontainers/postgresql');
    await expect(article).toContainText('TRUNCATE transfers');
    await expect(article).toContainText('ubuntu-latest');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/integration-testing"]').first()).toBeVisible();
  });
});
