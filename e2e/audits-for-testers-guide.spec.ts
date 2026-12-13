import { test, expect } from '@playwright/test';

test.describe('audits for testers guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/audits-for-testers');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('defines a nonconformity and warns against evidence made after the fact', async ({ page }) => {
    await expect(page.locator('article')).toContainText('non-fulfillment of a requirement');
    await expect(page.locator('article')).toContainText(/Never let an agent write "evidence" after the fact/);
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/prepare-test-evidence-for-an-audit"]').first()).toBeVisible();
  });
});
