import { test, expect } from '@playwright/test';

test.describe('linters guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/linters');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('says ESLint v10 removed the eslintrc system', async ({ page }) => {
    await expect(page.locator('article')).toContainText('removed the old .eslintrc system');
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/set-up-linters-for-agent-code"]').first()).toBeVisible();
  });
  test('shows the expect-expect rule from the inspector lab at a pinned commit', async ({ page }) => {
    const snip = page.locator('.snippet', { hasText: 'playwright/expect-expect' });
    await expect(snip.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/playwright-test-ai-inspector\/blob\/[0-9a-f]{40}\/eslint\.config\.mjs#L63-L69$/,
    );
  });
  test('the suppression waiver needs a code owner in CI', async ({ page }) => {
    await expect(page.locator('article')).toContainText(/the named login must be a code owner, listed in the base branch.s \.github\/CODEOWNERS/);
  });
});
