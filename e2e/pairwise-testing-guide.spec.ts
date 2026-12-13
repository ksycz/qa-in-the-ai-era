import { test, expect } from '@playwright/test';

test.describe('pairwise testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/pairwise-testing');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('explains the explosion, what pairwise misses and constraints', async ({ page }) => {
    await expect(page.locator('article')).toContainText('3 × 3 × 2 × 3 = 54 combinations');
    await expect(page.locator('article')).toContainText('9 tests are enough');
    await expect(page.locator('article h3', { hasText: 'What it misses' })).toBeVisible();
    await expect(page.locator('article h3', { hasText: 'Orthogonal arrays and covering arrays' })).toBeVisible();
    await expect(page.locator('article h3', { hasText: 'Constraints and invalid combinations' })).toBeVisible();
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/design-pairwise-tests"]').first()).toBeVisible();
  });
});
