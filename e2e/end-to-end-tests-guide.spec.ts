import { test, expect } from '@playwright/test';

test.describe('end-to-end tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/end-to-end-tests');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('says to keep them few and to leave a real failure red', async ({ page }) => {
    await expect(page.locator('article')).toContainText('70% unit tests, 20% integration tests, and 10% end-to-end tests');
    await expect(page.locator('article')).toContainText('leave it red and report it');
  });

  test('links to the how-to, risk-based testing and flaky tests', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-end-to-end-tests"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/risk-based-testing"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/flaky-tests"]').first()).toBeVisible();
  });
});
