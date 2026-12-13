import { test, expect } from '@playwright/test';

test.describe('boundary value testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/boundary-value-testing');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('explains 2-value and 3-value boundary value analysis', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: '2-value and 3-value BVA' })).toBeVisible();
    await expect(page.locator('article')).toContainText('5,000.00 and 5,000.01');
    await expect(page.locator('article')).toContainText('Five rows sit on the limit: one cent under (4,999.99)');
    await expect(page.locator('article')).toContainText('REQ-TL-10');
  });

  test('links to the how-to and to mutation testing', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-boundary-value-tests"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/test-types/mutation"]').first()).toBeVisible();
  });
});
