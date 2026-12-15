import { test, expect } from '@playwright/test';

test('home hero reads as a diff', async ({ page }) => {
  await page.goto('/');
  const h1 = page.getByRole('heading', { level: 1 });
  await expect(h1).toContainText(/^Tests that/);
  await expect(h1.locator('del')).toHaveText('pass');
  await expect(h1.locator('ins')).toHaveText('catch bugs');
  await expect(h1).toContainText(/, when AI writes the code\.$/);
  await expect(page.locator('.status-line')).toContainText(/✓ \d+ guides?\b/);
});

test('flagship tile links to the mutation testing guide', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /100% coverage\. All green\. Still wrong\./ })).toHaveAttribute('href', '/guides/mutation-testing');
});

test('leading quality tile links to the quality metrics guide', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /Good or lucky\?/ })).toHaveAttribute('href', '/guides/quality-metrics');
});

test('home lists the eight labs', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#labs li')).toHaveCount(8);
});

test('home has no console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/');
  expect(errors).toEqual([]);
});
