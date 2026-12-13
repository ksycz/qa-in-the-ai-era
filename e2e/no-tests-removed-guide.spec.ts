import { test, expect } from '@playwright/test';

test.describe('no tests removed or skipped guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/no-tests-removed');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('the approval is a code owner review, not the line', async ({ page }) => {
    await expect(page.locator('article')).toContainText(/a code owner.s review/);
  });

  test('links to the how-to for setting up the check', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/set-up-a-removed-tests-check"]').first()).toBeVisible();
  });
  test('says the lab counts only a code owner from the base branch, in CI', async ({ page }) => {
    await expect(page.locator('article')).toContainText(/must be a code owner, a user listed in the base branch.s \.github\/CODEOWNERS, with an approving review/);
  });
});
