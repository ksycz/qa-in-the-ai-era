import { test, expect } from '@playwright/test';

test.describe('set up a new packages check guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-a-new-packages-check');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Before you start', 'Steps', 'In the lab', 'Check it works, and its limits', 'In the cloud / at scale', 'Sources',
    ]);
  });

  test('links to the concept page for the why', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/new-packages"]').first()).toBeVisible();
  });

  test('shows the existence check from the golden path at a pinned commit', async ({ page }) => {
    const check = page.locator('.snippet', { hasText: "execFileSync('npm', ['view', name, 'name', '--json']" });
    await expect(check).toContainText('does not exist on npm');
    await expect(check.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/scripts\/new-dependency\.mjs#L67-L83$/,
    );
  });

  test('the layers table says what is built and what is only planned', async ({ page }) => {
    const table = page.locator('h3:has-text("Layers") ~ .table-scroll table').first();
    await expect(table.locator('tbody tr')).toHaveCount(8);
    await expect(table.locator('tr', { hasText: 'Ask a person before a new package' })).toContainText('Planned');
    await expect(table.locator('tr', { hasText: 'Age and download floors' })).toContainText('Built (inspector)');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(20);
  });
});
