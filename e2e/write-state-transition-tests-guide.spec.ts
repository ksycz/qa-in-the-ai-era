import { test, expect } from '@playwright/test';

test.describe('write state transition tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-state-transition-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Write the tests', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('fills every cell and checks the tests catch a forbidden transition', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: '2. Draw the state table, every cell filled or invalid' })).toBeVisible();
    await expect(page.locator('article h3', { hasText: 'Check the tests catch a forbidden transition' })).toBeVisible();
    await expect(page.locator('article')).toContainText('422, nothing sent');
    await expect(page.locator('article')).toContainText('decided / 400, nothing sent, the first answer kept');
  });

  test('links back to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/state-transition-testing"]').first()).toBeVisible();
  });
});
