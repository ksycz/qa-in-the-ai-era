import { test, expect } from '@playwright/test';

test.describe('API test type', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/test-types/api');
  });

  test('shows the card sections', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'What it is', 'The question it answers', 'What changes with AI', 'When yes / when no', 'Code', 'Tools', 'See it in the lab',
    ]);
  });

  test('sits on the service layer and runs in the fast and smoke stages', async ({ page }) => {
    await expect(page.getByText('test-types / functional / service')).toBeVisible();
    const where = page.getByRole('figure', { name: 'Where it runs' });
    await expect(where.locator('[aria-current="step"]')).toHaveText([/Fast/, /Smoke/]);
  });

  test('points to contract tests for the agreement between services', async ({ page }) => {
    await expect(page.getByText('Whether every consumer still gets the fields it reads (use contract tests)')).toBeVisible();
    await expect(page.locator('article a[href="/test-types/contract"]').first()).toBeVisible();
  });

  test('links to the guides', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/api-testing"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/write-api-tests"]').first()).toBeVisible();
  });
});
