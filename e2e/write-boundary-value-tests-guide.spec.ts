import { test, expect } from '@playwright/test';

test.describe('write boundary value tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-boundary-value-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Write the tests', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('checks the tests by changing <= to <', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: 'Check the tests catch an off-by-one' })).toBeVisible();
    await expect(page.locator('article')).toContainText('Change <= to <.');
    await expect(page.locator('article')).toContainText("The lab's tables have the rows just under each limit, 4,999.99 and 9,999.99.");
  });

  test('links back to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/boundary-value-testing"]').first()).toBeVisible();
  });
});
