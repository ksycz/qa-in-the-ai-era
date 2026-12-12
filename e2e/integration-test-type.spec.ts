import { test, expect } from '@playwright/test';

test.describe('integration test type', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/test-types/integration');
  });

  test('asks the integration question', async ({ page }) => {
    await expect(page.getByText('Does my code really work with the database, queue or service it talks to?')).toBeVisible();
  });

  test('links to the concept and the how-to', async ({ page }) => {
    await expect(page.locator('a[href="/guides/integration-testing"]').first()).toBeVisible();
    await expect(page.locator('a[href="/guides/write-integration-tests"]').first()).toBeVisible();
  });
});
