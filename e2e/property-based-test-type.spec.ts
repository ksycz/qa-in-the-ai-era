import { test, expect } from '@playwright/test';

test.describe('property-based test type', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/test-types/property-based');
  });

  test('shows the card sections', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'What it is', 'The question it answers', 'What changes with AI', 'When yes / when no', 'Code', 'Tools', 'See it in the lab',
    ]);
  });

  test('runs in the fast stage of the gate', async ({ page }) => {
    const where = page.getByRole('figure', { name: 'Where it runs' });
    await expect(where.locator('[aria-current="step"]')).toHaveText([/Stage 1 · Fast/]);
  });

  test('links to the guides', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/property-based-tests"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/write-property-based-tests"]').first()).toBeVisible();
  });
});
