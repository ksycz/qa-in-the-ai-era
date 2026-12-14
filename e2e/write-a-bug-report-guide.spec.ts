import { test, expect } from '@playwright/test';

test.describe('write a bug report guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-a-bug-report');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Write the report', 'The template', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/bug-reports"]').first()).toBeVisible();
  });

  test('says required fields are enforced only in public repositories', async ({ page }) => {
    await expect(page.locator('article')).toContainText('is enforced only in public repositories');
  });

  test('shows the lab form with a required "Filed by" field, at a pinned commit', async ({ page }) => {
    const form = page.locator('.snippet', { hasText: 'Filed by' }).filter({ hasText: 'S1 Critical' });
    await expect(form.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/playwright-ai-qa-workflow\/blob\/[0-9a-f]{40}\/\.github\/ISSUE_TEMPLATE\/bug\.yml#L83-L104$/,
    );
  });
});
