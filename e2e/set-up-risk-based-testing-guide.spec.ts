import { test, expect } from '@playwright/test';

test.describe('Set up risk-based testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-risk-based-testing');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Tiers in the gate', 'In the lab', 'Check it works, and its limits',
      'Pitfalls', 'In the cloud / at scale', 'Sources', 'See it in the lab',
    ]);
  });

  test('links back to the concept page for the why', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/risk-based-testing"]').first()).toBeVisible();
  });

  test('shows the risk check from the golden path at a pinned commit', async ({ page }) => {
    const check = page.locator('.snippet', { hasText: 'const untested = risks.filter' });
    await expect(check.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/scripts\/risk-check\.mjs#L38-L49$/,
    );
  });

  test('shows all six risks from risks.yml', async ({ page }) => {
    const risks = page.locator('.snippet', { hasText: 'RISK-TL-DUPLICATE' });
    await expect(risks.getByRole('link', { name: /View in repo/ })).toHaveAttribute('href', /\/risks\.yml#L1-L34$/);
    await expect(page.locator('article')).toContainText('lists six risks');
  });

  test('says no script reads the tier at the pinned commit', async ({ page }) => {
    await expect(page.locator('article')).toContainText('marked "not read by any gate yet"');
  });

  test('the tier table shows the lab\'s Tier 1 bar and labels Tier 2 and 3 as an example', async ({ page }) => {
    const table = page.locator('table', { has: page.locator('th', { hasText: 'Tier 1' }) }).filter({ hasText: 'Mutation score on changed code' });
    const headers = table.locator('thead th');
    await expect(headers.nth(2)).toContainText('Tier 2');
    await expect(headers.nth(2)).toContainText('example to adapt');
    await expect(headers.nth(3)).toContainText('Tier 3');
    await expect(headers.nth(3)).toContainText('example to adapt');
    await expect(headers.nth(1)).not.toContainText('example');
    await expect(table.locator('tr', { hasText: 'Mutation score on changed code' })).toContainText('80%');
    await expect(table.locator('tr', { hasText: 'Stage 0 · PR checks' })).toContainText('lab: built');
  });

  test('links the related guides', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/mutation-testing"]').first()).toBeVisible();
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(6);
    await expect(sources.first()).toHaveAttribute('href', /istqb\.org/);
  });
});
