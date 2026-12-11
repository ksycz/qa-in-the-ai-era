import { test, expect } from '@playwright/test';

test('about explains how the site is made', async ({ page }) => {
  await page.goto('/about');
  await expect(page.locator('main')).toContainText('AI-assisted, human-reviewed');
  await expect(page.getByRole('heading', { name: 'How this site is made' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'License' })).toBeVisible();
});
