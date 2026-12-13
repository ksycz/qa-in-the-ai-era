import { test, expect } from '@playwright/test';

test.describe('prepare test evidence for an audit guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/prepare-test-evidence-for-an-audit');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Prepare the evidence', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('states GitHub retention and traces REQ-TL-1', async ({ page }) => {
    await expect(page.locator('article')).toContainText('90 days by default');
    await expect(page.locator('article')).toContainText('REQ-TL-1');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/audits-for-testers"]').first()).toBeVisible();
  });
});
