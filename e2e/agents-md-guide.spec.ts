import { test, expect } from '@playwright/test';

test.describe('AGENTS.md vs hooks guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/agents-md-vs-hooks');
  });

  test('follows the guide skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Code', 'When to use which', 'In the cloud / at scale', 'Remember', 'Sources',
    ]);
  });

  test('shows the guard hook from the golden path at a pinned commit', async ({ page }) => {
    const guard = page.locator('.snippet', { hasText: 'export function hookAnswer' });
    await expect(guard).toContainText('exitCode: 2');
    await expect(guard.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/\.claude\/hooks\/command-guard\.ts#L186-L198$/,
    );
  });

  test('highlights the lines the lab added to the healer agent', async ({ page }) => {
    const healer = page.locator('.snippet', { hasText: 'Follow docs/conventions.md and CLAUDE.md' });
    await expect(healer.locator('.ec-line.mark').first()).toContainText('Follow docs/conventions.md and CLAUDE.md');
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
