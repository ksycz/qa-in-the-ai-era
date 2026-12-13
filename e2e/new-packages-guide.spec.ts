import { test, expect } from '@playwright/test';

test.describe('new packages guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/new-packages');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Remember', 'Sources',
    ]);
  });

  test('says why "the package exists" proves nothing', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: /package exists.? proves nothing/ })).toBeVisible();
    await expect(page.locator('article tr', { hasText: 'Made-up names that came back in all 10 re-runs' })).toContainText('43%');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(16);
    await expect(sources.first()).toHaveAttribute('href', 'https://arxiv.org/abs/2406.10279');
  });
});
