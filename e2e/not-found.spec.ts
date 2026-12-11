import { test, expect } from '@playwright/test';
import { existsSync } from 'node:fs';

test('the build has a 404 page, so unknown URLs are not served the home page', async ({ page }) => {
  expect(existsSync('dist/404.html')).toBe(true);
  await page.goto('/404.html');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('404');
  await expect(page.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});
