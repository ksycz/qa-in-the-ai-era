import { test, expect } from '@playwright/test';

test.describe('set up merge checks in Bitbucket Cloud guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-merge-checks-in-bitbucket-cloud');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Protect main step by step', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/quality-gates-in-bitbucket-cloud"]').first()).toBeVisible();
  });

  test('names the enforcing setting', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Prevent a merge with unresolved merge checks');
  });
});
