import { test, expect } from '@playwright/test';

test.describe('test a payment flow guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/test-a-payment-flow');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'The checklist', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('every write is sent twice, and the lab gaps are named', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('A repeat with the same key and the same body gets the first answer');
    await expect(article).toContainText('Only part of the ledger invariant, and no reconciliation.');
  });

  test('the concurrency check caps the approved total, not the number of approvals', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('The approved total must never be more than the limit.');
    await expect(article).toContainText('two may pass, and the third must be rejected');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/qa-in-fintech"]').first()).toBeVisible();
  });
});
