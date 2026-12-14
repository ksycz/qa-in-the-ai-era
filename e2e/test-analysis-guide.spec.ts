import { test, expect } from '@playwright/test';

test.describe('test analysis guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/test-analysis');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the how-to for finding test conditions', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/find-test-conditions"]').first()).toBeVisible();
  });

  test('says analysis answers what to test and design answers how', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText(/it answers the question .what to test\?./);
    await expect(article).toContainText(/How to test\?/);
  });

  test('quotes the glossary definition of a test condition', async ({ page }) => {
    await expect(page.locator('article')).toContainText('a testable aspect of a component or system that is intended to be tested');
  });
});
