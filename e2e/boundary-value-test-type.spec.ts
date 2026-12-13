import { test, expect } from '@playwright/test';

test.describe('boundary value test type', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/test-types/boundary-value');
  });

  test('shows the card sections', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'What it is', 'The question it answers', 'What changes with AI', 'When yes / when no', 'Code', 'Tools', 'See it in the lab',
    ]);
  });

  test('runs in the fast and end-to-end stages of the gate', async ({ page }) => {
    const where = page.getByRole('figure', { name: 'Where it runs' });
    await expect(where.locator('[aria-current="step"]')).toHaveText([/Fast/, /End to end/]);
  });

  test('links to the guides', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/boundary-value-testing"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/write-boundary-value-tests"]').first()).toBeVisible();
  });
});
