import { test, expect } from '@playwright/test';

test.describe('decision table testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/decision-table-testing');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('explains the order of checks and coverage', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: 'When rules overlap: the order of checks' })).toBeVisible();
    await expect(page.locator('article')).toContainText('2 × 2 × 2 = 8 rules');
    await expect(page.locator('article')).toContainText('feasible column');
    await expect(page.locator('article')).toContainText('all eight columns are covered, R6 included');
  });

  test('links to the how-to and to the requirements guides', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-decision-table-tests"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/tests-from-requirements"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/write-testable-requirements"]').first()).toBeVisible();
  });
});
