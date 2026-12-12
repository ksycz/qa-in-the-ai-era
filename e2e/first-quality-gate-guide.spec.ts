import { test, expect } from '@playwright/test';

test.describe('first quality gate guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/first-quality-gate');
  });

  test('follows the tutorial skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Build the gate', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('the example runs on pull_request, with a read-only token and pinned actions', async ({ page }) => {
    const example = page.locator('article pre').first();
    await expect(example).toContainText('on: pull_request');
    await expect(example).toContainText('contents: read');
    await expect(example).toContainText(/actions\/checkout@[0-9a-f]{40} # v\d/);
  });

  test('points to the next-step guides instead of a pair', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/quality-gate-github-actions"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/how-quality-gates-work-in-github-actions"]').first()).toBeVisible();
  });
});
