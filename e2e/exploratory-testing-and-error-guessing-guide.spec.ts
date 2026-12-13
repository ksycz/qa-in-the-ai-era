import { test, expect } from '@playwright/test';

test.describe('exploratory testing and error guessing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/exploratory-testing-and-error-guessing');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('explains sessions and fault attacks', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: 'Session-based testing: charter, time box, notes, debrief' })).toBeVisible();
    await expect(page.locator('article')).toContainText('simultaneously designed, executed, and evaluated');
    await expect(page.locator('article')).toContainText('A fault attack makes error guessing systematic.');
  });

  test('links to the how-to for running a session', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/run-an-exploratory-session"]').first()).toBeVisible();
  });
});
