import { test, expect } from '@playwright/test';

test.describe('API testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/api-testing');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('compares API tests with contract tests', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'API tests and contract tests', level: 3 })).toBeVisible();
    await expect(page.locator('article a[href="/guides/contract-testing"]').first()).toBeVisible();
    await expect(page.locator('article')).toContainText('Schema validation sits between them');
  });

  test('names BOLA from the OWASP API Security Top 10 and links tests from requirements', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('broken object level authorisation (BOLA)');
    await expect(article.locator('a[href="/guides/tests-from-requirements"]').first()).toBeVisible();
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-api-tests"]').first()).toBeVisible();
  });
});
