import { test, expect } from '@playwright/test';

test.describe('no tests removed or skipped guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/no-tests-removed');
  });

  test('follows the guide skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Code', 'Layers: what each one stops and misses', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('shows how the check names a removed test, from the golden path at a pinned commit', async ({ page }) => {
    const gone = page.locator('.snippet', { hasText: 'A test that moved to another file keeps its title' });
    await expect(gone.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/scripts\/test-guard\.mjs#L288-L296$/,
    );
  });

  test('says a count still cannot see a loosened assertion', async ({ page }) => {
    const row = page.locator('table tr', { hasText: 'changed to .toBeDefined()' });
    await expect(row).toContainText('Passes');
  });

  test('the approval is a code owner review, not the line', async ({ page }) => {
    await expect(page.locator('article')).toContainText(/a code owner.s review/);
    await expect(page.locator('article')).toContainText(/one account can.t approve its own pull request/);
  });
});
