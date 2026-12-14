import { test, expect } from '@playwright/test';

test.describe('test strategy guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/test-strategy');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the how-to for choosing a test approach', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/choose-a-test-approach"]').first()).toBeVisible();
  });

  test('names the seven strategy types', async ({ page }) => {
    const article = page.locator('article');
    for (const type of ['Analytical', 'Model-based', 'Methodical', 'Process-compliant', 'Reactive', 'Consultative', 'Regression-averse']) {
      await expect(article.locator('table strong', { hasText: new RegExp(`^${type}$`) })).toBeVisible();
    }
  });

  test('says the plan usually holds the strategy', async ({ page }) => {
    await expect(page.locator('article')).toContainText('So the plan holds the strategy.');
  });
});
