import { test, expect } from '@playwright/test';

test.describe('set up a check for removed tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-a-removed-tests-check');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Set up the check', 'In the lab', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('shows how the check names a removed test, from the golden path at a pinned commit', async ({ page }) => {
    const gone = page.locator('.snippet', { hasText: 'A test that moved to another file keeps its title' });
    await expect(gone.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/scripts\/test-guard\.mjs#L292-L300$/,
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

  test('links back to the concept page for the why', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/no-tests-removed"]').first()).toBeVisible();
  });
  test('a waiver clears in CI only for a code owner listed in the base branch CODEOWNERS', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('only if the login it names is a code owner and has already approved the PR');
    await expect(article).toContainText(/reads the base branch.s copy of that file/);
    await expect(article).toContainText('A team entry such as @org/team never matches');
    await expect(article).toContainText('If the file is missing, the check fails.');
    await expect(article).not.toContainText(/doesn.t check that it is a code owner/);
  });
});
