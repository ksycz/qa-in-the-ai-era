import { test, expect } from '@playwright/test';

test.describe('smoke tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/smoke-tests');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('gives the ISTQB definition and runs after deploy', async ({ page }) => {
    await expect(page.locator('article')).toContainText('ready for planned testing');
    await expect(page.locator('article')).toContainText('Right after each deploy, against the real environment');
  });

  test('links to the how-to and to synthetic monitoring', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-smoke-tests"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/shift-left-and-shift-right"]').first()).toBeVisible();
  });
});
