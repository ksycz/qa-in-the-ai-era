import { test, expect } from '@playwright/test';

test.describe('Secrets and customer data guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/secrets-and-customer-data');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Remember', 'Sources',
    ]);
  });

  test('links to the how-to for the setup', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/set-up-secret-and-data-checks"]').first()).toBeVisible();
  });

  test('explains that reading is already sharing', async ({ page }) => {
    await expect(page.locator('article li', { hasText: 'Reading is sharing.' })).toContainText('model provider');
  });

  test('keeps secrets and customer data apart: only a secret can be rotated', async ({ page }) => {
    const table = page.locator('h3:has-text("Two kinds of data") ~ .table-scroll table').first();
    await expect(table.locator('tr', { hasText: 'Can you undo it?' })).toContainText('you cannot rotate a customer');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(15);
    await expect(sources.first()).toHaveAttribute('href', /cheatsheetseries\.owasp\.org/);
  });
});
