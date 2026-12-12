import { test, expect } from '@playwright/test';

test.describe('set up contract tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-contract-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Set up the checks', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('shows the Pact consumer test and the oasdiff check', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('@pact-foundation/pact');
    await expect(article).toContainText('oasdiff/oasdiff-action/breaking');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/contract-testing"]').first()).toBeVisible();
  });
});
