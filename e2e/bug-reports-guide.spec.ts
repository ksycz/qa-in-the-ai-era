import { test, expect } from '@playwright/test';

test.describe('bug reports guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/bug-reports');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the how-to for writing a bug report', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-a-bug-report"]').first()).toBeVisible();
  });

  test('says a reported anomaly is not always a defect', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Not everything reported is a defect.');
  });

  test('links to the existing severity and triage pages instead of repeating them', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/severity-and-priority"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/triage-bugs"]').first()).toBeVisible();
  });
});
