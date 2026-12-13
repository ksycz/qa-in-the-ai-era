import { test, expect } from '@playwright/test';

test.describe('integration testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/integration-testing');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('gives the ISTQB definition, narrow and broad, and says no lab uses a real database', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('a test level that focuses on interactions between components or systems');
    await expect(article).toContainText('Narrow integration tests');
    await expect(article).toContainText('No lab has an integration test against a real database yet');
    await expect(article).toContainText('the only tests that call the API over real HTTP without a browser');
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-integration-tests"]').first()).toBeVisible();
  });
});
