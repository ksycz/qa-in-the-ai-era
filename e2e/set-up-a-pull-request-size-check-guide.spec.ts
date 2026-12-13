import { test, expect } from '@playwright/test';

test.describe('set up a pull request size check guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-a-pull-request-size-check');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Steps', 'In the lab', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the concept page for the why', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/pull-request-size"]').first()).toBeVisible();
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

  test('never splits a change from its tests to get under the limit', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Never split a change from its tests to get under the limit');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(7);
    await expect(sources.first()).toHaveAttribute('href', 'https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/');
  });
});
