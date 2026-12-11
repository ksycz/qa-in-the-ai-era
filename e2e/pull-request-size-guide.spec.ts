import { test, expect } from '@playwright/test';

test.describe('pull request size guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/pull-request-size');
  });

  test('follows the guide skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Code', 'When it helps and when it hurts', 'In the cloud / at scale', 'Remember', 'Sources',
    ]);
  });

  test('shows the size decision from the golden path at a pinned commit', async ({ page }) => {
    const decision = page.locator('.snippet', { hasText: 'Consider splitting it so a reviewer can read all of it' });
    await expect(decision).toContainText('Large PR:');
    await expect(decision.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/scripts\/pr-size\.mjs#L66-L71$/,
    );
  });

  test('the lab table says what happens over 1,000 lines', async ({ page }) => {
    const row = page.locator('table tr', { hasText: 'over 1,000' });
    await expect(row).toContainText('fails in CI');
    await expect(row).toContainText('Large PR:');
  });

  test('never splits a change from its tests', async ({ page }) => {
    const row = page.locator('table tr', { hasText: 'Splitting a change from its proof' });
    await expect(row).toContainText('Never split here');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ table a');
    await expect(sources).toHaveCount(14);
    await expect(sources.first()).toHaveAttribute('href', 'https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/');
  });
});
