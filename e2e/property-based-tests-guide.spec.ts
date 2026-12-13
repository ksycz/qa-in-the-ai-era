import { test, expect } from '@playwright/test';

test.describe('property-based tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/property-based-tests');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('explains shrinking and seeds, and warns about tautologies', async ({ page }) => {
    const article = page.locator('article');
    await expect(article.getByRole('heading', { name: 'Shrinking', level: 3 })).toBeVisible();
    await expect(article.getByRole('heading', { name: 'Seeds and reproducing a failure', level: 3 })).toBeVisible();
    await expect(article).toContainText('can be a tautology');
    await expect(article).toContainText('The golden path lab uses the second policy');
    await expect(article).toContainText('The golden path lab had this problem and fixed it');
  });

  test('links to its how-to, mutation testing and tests from requirements', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-property-based-tests"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/test-types/mutation"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/tests-from-requirements"]').first()).toBeVisible();
  });
});
