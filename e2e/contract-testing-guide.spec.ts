import { test, expect } from '@playwright/test';

test.describe('contract testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/contract-testing');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('names can-i-deploy and says the lab has no contract tests yet', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('can-i-deploy');
    await expect(article).toContainText('The golden path lab has no contract tests yet');
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/set-up-contract-tests"]').first()).toBeVisible();
  });
});
