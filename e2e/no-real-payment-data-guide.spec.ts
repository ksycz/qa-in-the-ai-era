import { test, expect } from '@playwright/test';

test.describe('no real payment data guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/no-real-payment-data');
  });

  test('follows the guide skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Code', 'When to use which, and limits', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('shows the IBAN check from the golden path at a pinned commit', async ({ page }) => {
    const check = page.locator('.snippet', { hasText: 'const mod97' });
    await expect(check).toContainText('isIban');
    await expect(check.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/scripts\/payment-data\.mjs#L24-L32$/,
    );
  });

  test('says the scan runs in Stage 0, so docs-only changes are scanned', async ({ page }) => {
    const where = page.locator('article p', { hasText: 'docs-only' }).first();
    await expect(where).toContainText('Stage 0');
  });

  test('keeps the limits the scan still has', async ({ page }) => {
    const limits = page.locator('article li', { hasText: 'Luhn' }).filter({ hasText: 'schemes' });
    await expect(limits).toHaveCount(1);
    await expect(page.locator('article li', { hasText: 'typo' })).toContainText('check digits');
  });

  test('prints no card-number-shaped or IBAN-shaped string', async ({ page }) => {
    const text = await page.locator('article').innerText();
    expect(text).not.toMatch(/(?<!\d)\d(?:[ -]?\d){12,18}(?!\d)/);
    expect(text).not.toMatch(/\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,}/);
  });
});
