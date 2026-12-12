import { test, expect } from '@playwright/test';

test.describe('end-to-end test type', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/test-types/end-to-end');
  });

  test('shows the card sections', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'What it is', 'The question it answers', 'What changes with AI', 'When yes / when no', 'Code', 'Tools', 'See it in the lab',
    ]);
  });

  test('runs in the end-to-end stage of the gate', async ({ page }) => {
    const where = page.getByRole('figure', { name: 'Where it runs' });
    await expect(where.locator('[aria-current="step"]')).toHaveText([/End to end/]);
  });

  test('links to the guides', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/end-to-end-tests"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/write-end-to-end-tests"]').first()).toBeVisible();
  });
});
