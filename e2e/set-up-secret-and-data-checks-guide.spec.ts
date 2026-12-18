import { test, expect } from '@playwright/test';

test.describe('set up checks for secrets and customer data guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-secret-and-data-checks');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Before you start', 'Steps', 'In the lab', 'Check it works, and its limits', 'If something leaks', 'In the cloud / at scale', 'Sources',
    ]);
  });

  test('links to the concept page for the why', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/secrets-and-customer-data"]').first()).toBeVisible();
  });

  test('shows the payment-data scan from the golden path at a pinned commit', async ({ page }) => {
    const luhn = page.locator('.snippet', { hasText: 'const luhn = (digits)' });
    await expect(luhn).toContainText('sum % 10 === 0');
    await expect(luhn.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/scripts\/payment-data\.mjs#L5-L16$/,
    );
  });

  test('the layers table says what each layer stops and misses', async ({ page }) => {
    const table = page.locator('h3:has-text("Layers") ~ .table-scroll table').first();
    await expect(table.locator('th')).toHaveText(['Layer', 'Stops', 'Misses']);
    await expect(table.locator('tr', { hasText: 'Payment-data scan' })).toContainText('card numbers from the few schemes');
  });

  test('lists the scan\'s own stated misses with their lines at the pin', async ({ page }) => {
    await expect(page.locator('article li', { hasText: 'Some IBAN layouts' })).toContainText('lines 64 to 66');
    await expect(page.locator('article li', { hasText: 'Some card layouts' })).toContainText('lines 102 to 105');
  });

  test('the agent guards for secrets and customer data are marked as mostly planned, with publish built', async ({ page }) => {
    await expect(page.locator('table tr', { hasText: 'Guard: secret files (Task 1b)' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 3, name: /Agent guards for secrets and customer data \(mostly planned\)/ })).toBeVisible();
    await expect(page.locator('article')).toContainText(/One guard from the owner.s notes is built: publish\./);
  });

  test('a leaked secret is rotated before it is deleted', async ({ page }) => {
    await expect(page.locator('h2:has-text("If something leaks") ~ ol li').first()).toContainText('Make a new secret');
  });

  test('prints no card-number-shaped or IBAN-shaped string', async ({ page }) => {
    const text = await page.locator('article').innerText();
    expect(text).not.toMatch(/(?<![\d.])\d(?:[ -]?\d){12,18}(?!\d)/);
    expect(text).not.toMatch(/\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,}/);
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(7);
    await expect(sources.first()).toHaveAttribute('href', /cheatsheetseries\.owasp\.org/);
  });
});
