import { test, expect } from '@playwright/test';

test.describe('choose a test approach guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/choose-a-test-approach');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Choose the approach', 'In the lab', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/test-strategy"]').first()).toBeVisible();
  });

  test('checks the choice against the failure patterns', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: 'Check it against the ways strategies fail' })).toBeVisible();
  });

  test('shows the lab strategy section on AI and human roles, at a pinned commit', async ({ page }) => {
    const roles = page.locator('.snippet', { hasText: 'AI and human roles' });
    await expect(roles.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/playwright-ai-qa-workflow\/blob\/[0-9a-f]{40}\/docs\/test-strategy\.md#L34-L46$/,
    );
  });
});
