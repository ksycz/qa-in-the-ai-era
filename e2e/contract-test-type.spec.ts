import { test, expect } from '@playwright/test';

test.describe('contract test type', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/test-types/contract');
  });

  test('asks the contract question', async ({ page }) => {
    await expect(page.getByText('does every service that calls it still get what it needs?')).toBeVisible();
  });

  test('points to API tests for business rules', async ({ page }) => {
    await expect(page.locator('a[href="/test-types/api"]').first()).toBeVisible();
  });

  test('links to the concept and the how-to', async ({ page }) => {
    await expect(page.locator('a[href="/guides/contract-testing"]').first()).toBeVisible();
    await expect(page.locator('a[href="/guides/set-up-contract-tests"]').first()).toBeVisible();
  });
});
