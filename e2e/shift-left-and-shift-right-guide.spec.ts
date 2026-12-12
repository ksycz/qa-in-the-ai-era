import { test, expect } from '@playwright/test';

test.describe('shift-left and shift-right guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/shift-left-and-shift-right');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('quotes ISTQB: shift-left does not drop later testing', async ({ page }) => {
    await expect(page.locator('article')).toContainText('does not mean that testing later in the SDLC should be neglected');
  });

  test('says shift-right is informal shorthand', async ({ page }) => {
    await expect(page.locator('article')).toContainText(/Shift-right.{0,2} is industry shorthand/);
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/connect-shift-left-and-shift-right"]').first()).toBeVisible();
  });
});
