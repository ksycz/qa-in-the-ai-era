import { expect, test } from '@playwright/test';

test('SHIP-1: shows free shipping for €50.00', async ({ page }) => {
  await page.goto('/checkout?total=5000');
  await expect(page.getByRole('status')).toHaveText('Shipping: free');
});
