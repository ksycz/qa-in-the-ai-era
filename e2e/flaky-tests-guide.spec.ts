import { test, expect } from '@playwright/test';

test.describe('flaky tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/flaky-tests');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('quarantine is a skip that links to the no-tests-removed page', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Quarantine is a skip');
    await expect(page.locator('article a[href="/guides/no-tests-removed"]').first()).toBeVisible();
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/handle-flaky-tests"]').first()).toBeVisible();
  });
});
