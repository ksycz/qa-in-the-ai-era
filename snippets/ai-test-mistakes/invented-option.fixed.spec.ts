import { expect, test } from '@playwright/test';

test('shows that the payment was accepted', async ({ page }) => {
  await page.goto('/payment');
  await expect(page.getByRole('status')).toHaveText('Payment accepted');
});
