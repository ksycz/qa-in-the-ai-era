import { test, expect } from '@playwright/test';

test.describe('QA in fintech guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/qa-in-fintech');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('money is whole minor units and a reused key with another body gets 422', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('whole numbers of minor units');
    await expect(article).toContainText('suggests status 422');
  });

  test('links to the how-to and to the payment data scan', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/test-a-payment-flow"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/set-up-a-payment-data-scan"]').first()).toBeVisible();
  });
});
