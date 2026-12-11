import { test, expect } from '@playwright/test';

test('home responds and has the site title', async ({ page }) => {
  const res = await page.goto('/');
  expect(res?.status()).toBe(200);
  await expect(page).toHaveTitle(/QA in the AI Era/);
});
