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

  test('sets N to one status per CI job', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Set N to exactly the number of statuses a full pull request run sends, one per CI job.');
  });

  test('warns that overlapping restrictions add up', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Named users and groups from every matching restriction add up');
  });
});
