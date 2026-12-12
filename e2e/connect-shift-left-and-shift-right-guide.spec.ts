import { test, expect } from '@playwright/test';

test.describe('connect shift-left and shift-right guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/connect-shift-left-and-shift-right');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'The routine', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('has the five steps of the routine', async ({ page }) => {
    await expect(page.locator('article h3')).toHaveText([
      '1. Map your current checks onto left and right',
      '2. Pick one production signal per critical flow',
      '3. Turn each production incident into a regression test and a Definition of tested review',
      '4. Run a synthetic check from an existing end-to-end test',
      '5. Release behind a flag with a canary and a rollback rule',
    ]);
  });

  test('a synthetic check uses a dedicated test account', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Create a dedicated test account in production');
  });

  test('links back to the concept page for the why', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/shift-left-and-shift-right"]').first()).toBeVisible();
  });
});
