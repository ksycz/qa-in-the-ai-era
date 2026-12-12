import { test, expect } from '@playwright/test';

test.describe('Secrets and customer data guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/secrets-and-customer-data');
  });

  test('follows the guide skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Code',
      'Layers: what each one stops and misses', 'If something leaks', 'In the cloud / at scale', 'Remember', 'Sources',
    ]);
  });

  test('shows the payment-data scan from the golden path at a pinned commit', async ({ page }) => {
    const luhn = page.locator('.snippet', { hasText: 'const luhn = (digits)' });
    await expect(luhn).toContainText('sum % 10 === 0');
    await expect(luhn.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/scripts\/payment-data\.mjs#L5-L16$/,
    );
  });

  test('the layers table says what each layer stops and misses', async ({ page }) => {
    const table = page.locator('h2:has-text("Layers") ~ table').first();
    await expect(table.locator('th')).toHaveText(['Layer', 'Stops', 'Misses']);
    await expect(table.locator('tr', { hasText: 'Payment-data scan' })).toContainText('card numbers from the few schemes');
  });

  test('the agent guards for secret files are marked as planned', async ({ page }) => {
    await expect(page.locator('table tr', { hasText: 'Guard: secret files (Task 1b)' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: /Agent guards for secrets and customer data \(planned\)/ })).toBeVisible();
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ table a');
    await expect(sources).toHaveCount(18);
    await expect(sources.first()).toHaveAttribute('href', /cheatsheetseries\.owasp\.org/);
  });
});
