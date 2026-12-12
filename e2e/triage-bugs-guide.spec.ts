import { test, expect } from '@playwright/test';

test.describe('triage bugs guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/triage-bugs');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Set up triage', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to its concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/severity-and-priority"]').first()).toBeVisible();
  });

  test('has the severity scale and the 3 by 3 matrix', async ({ page }) => {
    await expect(page.locator('table tr', { hasText: 'S1 Critical' }).first()).toContainText('A transfer over the limit is approved');
    await expect(page.locator('table tr', { hasText: 'Impact \\ Likelihood' })).toContainText('Low');
  });

  test('an agent proposes severity and leaves priority to triage', async ({ page }) => {
    await expect(page.locator('article')).toContainText('proposes a severity, and leaves priority empty');
  });
});
