import { test, expect } from '@playwright/test';

test.describe('set up linters for agent code guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-linters-for-agent-code');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Set up the linter', 'In the lab', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('turns off inline disable comments', async ({ page }) => {
    await expect(page.locator('article')).toContainText('noInlineConfig');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/linters"]').first()).toBeVisible();
  });
});
