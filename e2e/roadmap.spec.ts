import { test, expect } from '@playwright/test';

test('roadmap shows the four sections from ROADMAP.md', async ({ page }) => {
  await page.goto('/roadmap');
  await expect(page.locator('main h2')).toHaveText(['Done', 'Next', 'Later', 'Left out on purpose']);
  await expect(page.locator('.col').nth(1)).toContainText('The other v1 guides');
});
