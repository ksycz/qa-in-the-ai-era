import { expect, test } from '@playwright/test';

test('SHIP-1: shows free shipping for €50.00', async ({ page }) => {
  await page.goto('/checkout?total=5000');
  await page.waitForTimeout(1000);
  const text = await page.locator('main > div > p:nth-child(2)').textContent();
  expect(text).toBe('Shipping: free');
});
