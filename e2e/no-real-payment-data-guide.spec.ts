import { test, expect } from '@playwright/test';

test.describe('no real payment data guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/no-real-payment-data');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('quotes the PCI DSS rule on live PANs in pre-production', async ({ page }) => {
    await expect(page.locator('article li', { hasText: '6.5.5' })).toContainText('Live PANs are not used in pre-production environments');
  });

  test('explains why a regex alone is not enough, both ways', async ({ page }) => {
    const table = page.locator('article table', { hasText: 'False positive' });
    await expect(table).toContainText('False negative');
  });

  test('links to the how-to for setting up the scan', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/set-up-a-payment-data-scan"]').first()).toBeVisible();
  });

  test('prints no card-number-shaped or IBAN-shaped string', async ({ page }) => {
    const text = await page.locator('article').innerText();
    expect(text).not.toMatch(/(?<!\d)\d(?:[ -]?\d){12,18}(?!\d)/);
    expect(text).not.toMatch(/\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,}/);
  });
});
