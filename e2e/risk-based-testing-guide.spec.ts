import { test, expect } from '@playwright/test';

test.describe('Risk-based testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/risk-based-testing');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the how-to for the setup', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/set-up-risk-based-testing"]').first()).toBeVisible();
  });

  test('links the related guides', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/mutation-testing"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/agents-md-vs-hooks"]').first()).toBeVisible();
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(10);
    await expect(sources.first()).toHaveAttribute('href', /istqb\.org/);
  });
});
