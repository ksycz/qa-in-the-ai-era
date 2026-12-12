import { test, expect } from '@playwright/test';

test.describe('release strategies guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/release-strategies');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Choosing one', 'Pitfalls',
      'Quality does not end with the release', 'Remember', 'Sources',
    ]);
  });

  test('keeps the rule to test the exact commit you release', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Test the exact commit you release');
    await expect(page.locator('article')).toContainText('A version number is a claim');
  });

  test('links to the how-to for the lab setups', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/release-setups-in-practice"]').first()).toBeVisible();
  });
});
