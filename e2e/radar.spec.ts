import { test, expect } from '@playwright/test';

test('radar has one dot per entry and an anchor per entry', async ({ page }) => {
  await page.goto('/radar');
  const entries = page.locator('[data-radar-entry]');
  const n = await entries.count();
  expect(n).toBeGreaterThan(0);
  await expect(page.locator('svg.radar a.dot')).toHaveCount(n);
  await expect(page.locator('#stryker')).toContainText('Stryker');
});

test('radar entry links to the pages that use it', async ({ page }) => {
  await page.goto('/radar#stryker');
  await expect(page.locator('#stryker').getByRole('link', { name: 'Mutation testing' })).toHaveAttribute('href', '/guides/mutation-testing');
});
