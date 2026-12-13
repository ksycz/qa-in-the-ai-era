import { test, expect } from '@playwright/test';

test.describe('set up a payment data scan guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-a-payment-data-scan');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Before you start', 'Steps', 'In the lab', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('links to the concept page for the why', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/no-real-payment-data"]').first()).toBeVisible();
  });

  test('shows the IBAN check from the golden path at a pinned commit', async ({ page }) => {
    const check = page.locator('.snippet', { hasText: 'const mod97' });
    await expect(check).toContainText('isIban');
    await expect(check.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/scripts\/payment-data\.mjs#L24-L32$/,
    );
  });

  test('shows the whole card number search at the pinned commit', async ({ page }) => {
    const cards = page.locator('.snippet', { hasText: 'every stretch of whole groups' });
    await expect(cards.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/scripts\/payment-data\.mjs#L96-L119$/,
    );
  });

  test('lists the card layouts the scan still misses', async ({ page }) => {
    await expect(page.locator('article li', { hasText: 'A card number whose groups are split' })).toContainText('one space, dot or dash');
    await expect(page.locator('article li', { hasText: 'right after a short number' })).toContainText('still flagged');
  });

  test('says the scan runs in Stage 0, so docs-only changes are scanned', async ({ page }) => {
    const where = page.locator('article li', { hasText: 'docs-only' });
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
