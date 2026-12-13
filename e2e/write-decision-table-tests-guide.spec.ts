import { test, expect } from '@playwright/test';

test.describe('write decision table tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-decision-table-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Write the tests', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('checks the tests by swapping two checks', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: 'Check it by swapping two checks in the code' })).toBeVisible();
    await expect(page.locator('article')).toContainText('All four rows passed with every swap.');
    await expect(page.locator('article')).toContainText("'%s (%s) → %s'");
    await expect(page.locator('article')).toContainText('R6 (F F T) → INVALID_AMOUNT');
  });

  test('links back to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/decision-table-testing"]').first()).toBeVisible();
  });
});
