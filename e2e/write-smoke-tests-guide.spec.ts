import { test, expect } from '@playwright/test';

test.describe('write smoke tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-smoke-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Steps', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('tags smoke tests and runs them after deploy with a time limit', async ({ page }) => {
    await expect(page.locator('article')).toContainText('--grep @smoke');
    await expect(page.locator('article')).toContainText('timeout-minutes');
    await expect(page.locator('article')).toContainText('Run them after each deploy against the live URL');
    await expect(page.locator('article')).toContainText('This command assumes you picked the tag in step 2.');
    await expect(page.locator('article h3', { hasText: 'Run them in CI' })).toContainText('Run them in CI before the slow stages');
  });

  test('links to its concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/smoke-tests"]').first()).toBeVisible();
  });
});
