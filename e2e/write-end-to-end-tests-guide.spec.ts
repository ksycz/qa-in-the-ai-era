import { test, expect } from '@playwright/test';

test.describe('write end-to-end tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-end-to-end-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Steps', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('runs after smoke with a time limit and no retries', async ({ page }) => {
    await expect(page.locator('article')).toContainText('needs: [changes, packages, fast, smoke]');
    await expect(page.locator('article')).toContainText('timeout-minutes: 10');
    await expect(page.locator('article')).toContainText('Keep retries: 0');
  });

  test('signs in once with a saved session, and says the API setup is generic', async ({ page }) => {
    await expect(page.locator('article')).toContainText('storageState({ path: AUTH_FILE })');
    await expect(page.locator('article')).toContainText('This example is generic');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/end-to-end-tests"]').first()).toBeVisible();
  });
});
