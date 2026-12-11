import { test, expect } from '@playwright/test';

test.describe('new packages guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/new-packages');
  });

  test('follows the guide skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Code', 'Layers: what each one stops and misses', 'In the cloud / at scale', 'Remember', 'Sources',
    ]);
  });

  test('shows the existence check from the golden path at a pinned commit', async ({ page }) => {
    const check = page.locator('.snippet', { hasText: "execFileSync('npm', ['view', name, 'name']" });
    await expect(check).toContainText('does not exist on npm');
    await expect(check.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/scripts\/new-dependency\.mjs#L47-L59$/,
    );
  });

  test('the layers table says what is built and what is only planned', async ({ page }) => {
    const table = page.locator('h2:has-text("Layers") ~ table').first();
    await expect(table.locator('tbody tr')).toHaveCount(8);
    await expect(table.locator('tr', { hasText: 'Ask a person before a new package' })).toContainText('Planned');
    await expect(table.locator('tr', { hasText: 'Age and download floors' })).toContainText('Built (inspector)');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ table a');
    await expect(sources).toHaveCount(29);
    await expect(sources.first()).toHaveAttribute('href', 'https://arxiv.org/abs/2406.10279');
  });
});
