import { test, expect } from '@playwright/test';

test.describe('design pairwise tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/design-pairwise-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Design the tests', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('says the example is made up and shows the counts', async ({ page }) => {
    await expect(page.locator('article')).toContainText('The example is made up.');
    await expect(page.locator('article')).toContainText('54 combinations, 45 of them valid, 9 tests.');
    await expect(page.locator('article')).toContainText('pairs needed: 44 missing: []');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/pairwise-testing"]').first()).toBeVisible();
  });
});
