import { test, expect } from '@playwright/test';

test.describe('run an exploratory session guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/run-an-exploratory-session');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Run the session', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('has a charter, a session sheet, a debrief and a follow-up step', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: '1. Pick an area and write a charter' })).toBeVisible();
    await expect(page.locator('article h3', { hasText: '4. Debrief' })).toBeVisible();
    await expect(page.locator('article h3', { hasText: '5. Turn findings into tests or risks' })).toBeVisible();
    await expect(page.locator('article')).toContainText('to discover whether the day\'s total can go over the limit');
  });

  test('links back to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/exploratory-testing-and-error-guessing"]').first()).toBeVisible();
  });
});
