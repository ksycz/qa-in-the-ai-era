import { test, expect } from '@playwright/test';

test.describe('set up linters for agent code guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-linters-for-agent-code');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Set up the linter', 'In the lab', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('turns off inline disable comments', async ({ page }) => {
    await expect(page.locator('article')).toContainText('noInlineConfig');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/linters"]').first()).toBeVisible();
  });
  test('shows the expect-expect rule from the inspector lab at a pinned commit', async ({ page }) => {
    const snip = page.locator('.snippet', { hasText: 'playwright/expect-expect' });
    await expect(snip.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/playwright-test-ai-inspector\/blob\/[0-9a-f]{40}\/eslint\.config\.mjs#L63-L69$/,
    );
  });

  test('says plainly what is built and what is not enforced yet', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('It reports unused disable comments as errors');
    await expect(article).toContainText(/It isn.t a required check yet/);
    await expect(page.locator('.snippet', { hasText: 'Count new suppression comments' }).getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/playwright-test-ai-inspector\/blob\/[0-9a-f]{40}\/\.github\/workflows\/suppressions\.yml#L53-L65$/,
    );
  });
  test('the suppression waiver needs a code owner from the base branch CODEOWNERS', async ({ page }) => {
    await expect(page.locator('article')).toContainText(/<name> must be a code owner, a user listed in the base branch.s \.github\/CODEOWNERS/);
  });
});
