import { test, expect } from '@playwright/test';

test.describe('AGENTS.md vs hooks guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/agents-md-vs-hooks');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'When to use which',
      'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the how-to for the setup', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/set-up-agents-md-and-hooks"]').first()).toBeVisible();
  });

  test('instruction files are advice, not enforcement', async ({ page }) => {
    await expect(page.locator('article')).toContainText('aren\'t enforced configuration');
  });

  test('the decision table says which guards are only planned', async ({ page }) => {
    const row = page.locator('table tr', { hasText: 'Never read `.env` or keys' }).or(page.locator('table tr', { hasText: 'Never read .env or keys' }));
    await expect(row.first()).toContainText('planned');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ table a');
    await expect(sources).toHaveCount(16);
    await expect(sources.first()).toHaveAttribute('href', 'https://agents.md');
  });
});
