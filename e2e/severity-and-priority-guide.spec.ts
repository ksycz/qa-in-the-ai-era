import { test, expect } from '@playwright/test';

test.describe('severity and priority guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/severity-and-priority');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('says who sets severity and who sets priority', async ({ page }) => {
    await expect(page.locator('article')).toContainText('The reporter proposes severity. The product owner or lead sets priority.');
  });

  test('links to its how-to and to the risk pages', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/triage-bugs"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/risk-based-testing"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/set-up-risk-based-testing"]').first()).toBeVisible();
  });
});
