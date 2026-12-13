import { test, expect } from '@playwright/test';

test.describe('pull request size guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/pull-request-size');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'When it helps and when it hurts', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the how-to for the setup', async ({ page }) => {
    await expect(page.locator('article a[href^="/guides/set-up-a-pull-request-size-check"]').first()).toBeVisible();
  });

  test('a size gate warns, stops, and accepts a reason', async ({ page }) => {
    const row = page.locator('table tr', { hasText: 'Escape hatch' });
    await expect(row).toContainText('The hard stop passes when the description gives a reason');
  });

  test('never splits a change from its tests', async ({ page }) => {
    const row = page.locator('table tr', { hasText: 'Splitting a change from its proof' });
    await expect(row).toContainText('Never split here');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(14);
    await expect(sources.first()).toHaveAttribute('href', 'https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/');
  });
});
