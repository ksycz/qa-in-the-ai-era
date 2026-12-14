import { test, expect } from '@playwright/test';

test.describe('find the test conditions in a requirement guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/find-test-conditions');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Analyse the requirement', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/test-analysis"]').first()).toBeVisible();
  });

  test('splits REQ-1.3 into six conditions, from the lab at a pinned commit', async ({ page }) => {
    await expect(page.locator('article')).toContainText('C1.3-6');
    const req = page.locator('.snippet', { hasText: 'An order has at most 10 tickets' });
    await expect(req.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/playwright-ai-qa-workflow\/blob\/[0-9a-f]{40}\/requirements\/order\.md#L11/,
    );
  });

  test('turns gaps into questions, not guesses', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Do not answer them yourself.');
  });
});
