import { test, expect } from '@playwright/test';

test('search button opens a dialog, finds the mutation guide, Escape returns focus', async ({ page }) => {
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Search' });
  await button.click();
  const dialog = page.getByRole('dialog', { name: 'Search' });
  await expect(dialog).toBeVisible();
  const input = dialog.getByRole('textbox');
  await expect(input).toBeFocused();
  await input.fill('mutation');
  await expect(dialog.locator('a[href*="/guides/mutation-testing"]').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
});

test('Control+K opens search', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+K');
  await expect(page.getByRole('dialog', { name: 'Search' })).toBeVisible();
});

test('search finds news items and radar entries', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Search' }).click();
  const dialog = page.getByRole('dialog', { name: 'Search' });
  await dialog.getByRole('textbox').fill('Fixture news item');
  await expect(dialog.locator('a[href*="/news"]').first()).toBeVisible();
  await dialog.getByRole('textbox').fill('Stryker');
  await expect(dialog.locator('a[href*="/radar"]').first()).toBeVisible();
});

test('typing straight after Control+K is not lost, even on a slow network', async ({ page }) => {
  await page.route('**/pagefind/pagefind-ui.js', async (route) => {
    await new Promise((r) => setTimeout(r, 800));
    await route.continue();
  });
  await page.goto('/');
  await page.keyboard.press('Control+K');
  await page.keyboard.type('mutation');
  const dialog = page.getByRole('dialog', { name: 'Search' });
  await expect(dialog.getByRole('textbox')).toHaveValue('mutation');
  await expect(dialog.locator('a[href*="/guides/mutation-testing"]').first()).toBeVisible();
  await expect(dialog.getByRole('textbox')).toBeFocused();
});
