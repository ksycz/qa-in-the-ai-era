import { test, expect } from '@playwright/test';

test.describe('SLIs, SLOs and error budgets guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/slis-slos-and-error-budgets');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/set-an-slo-and-error-budget"]').first()).toBeVisible();
  });

  test('the error budget is 100% minus the SLO, with the worked example', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('The error budget is 100% minus the SLO');
    await expect(article).toContainText('1,000 failed requests');
  });

  test('a burn rate of 1,000 spends a 30-day budget in 43 minutes', async ({ page }) => {
    await expect(page.locator('article table').filter({ hasText: 'Budget gone in' })).toContainText('43 minutes');
  });
});
