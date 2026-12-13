import { test, expect } from '@playwright/test';

test.describe('set an SLO and error budget guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-an-slo-and-error-budget');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Set the SLO', 'Work out the error budget', 'Write the error budget policy',
      'Use the budget in release decisions', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/slis-slos-and-error-budgets"]').first()).toBeVisible();
  });

  test('the policy halts releases except P0 and security fixes', async ({ page }) => {
    await expect(page.locator('article')).toContainText('stop all changes and releases except P0 fixes and security fixes');
  });

  test('warns that low traffic leaves no budget', async ({ page }) => {
    await expect(page.locator('article')).toContainText('one failure spends all of it');
  });
});
