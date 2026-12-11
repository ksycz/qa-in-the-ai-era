import { test, expect } from '@playwright/test';

test.describe('mutation testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/mutation-testing');
  });

  test('shows PR 9 and PR 25 scores and the failing gate', async ({ page }) => {
    const grids = page.locator('figure.mutants');
    await expect(grids.nth(0)).toContainText('9 killed, 3 survived, 75%, below the 80% bar');
    await expect(grids.nth(0).locator('[data-state="survived"]')).toHaveCount(3);
    await expect(grids.nth(1)).toContainText('47 killed, 2 survived, 95.92%, meets the 80% bar');
    await expect(page.getByText('can this PR merge?')).toBeVisible();
  });

  test('links to the lab at a pinned commit', async ({ page }) => {
    const view = page.getByRole('link', { name: /View in repo/ }).first();
    await expect(view).toHaveAttribute('href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\//);
    await expect(page.getByRole('link', { name: /PR 9/ }).first()).toHaveAttribute('href', 'https://github.com/ksycz/quality-golden-path/pull/9');
  });

  test('highlights the buggy line from PR 9', async ({ page }) => {
    await expect(page.locator('.ec-line.mark').first()).toContainText('amountCents < MAX_SINGLE_TRANSFER_CENTS');
  });

  test('follows the guide skeleton', async ({ page }) => {
    const h2 = await page.locator('article h2').allTextContents();
    const order = ['Why it matters', 'How it works', 'Code', 'What changes with AI', 'See it in the lab'];
    const idx = order.map((h) => h2.indexOf(h));
    expect(idx.every((i) => i >= 0), `missing one of ${order.join(', ')} in ${h2.join(' | ')}`).toBe(true);
    expect(idx.every((v, i) => i === 0 || v > idx[i - 1]), `wrong order: ${h2.join(' | ')}`).toBe(true);
  });
});

test('mutation test type links to the guide', async ({ page }) => {
  await page.goto('/test-types/mutation');
  await expect(page.getByRole('link', { name: /mutation testing guide/i })).toHaveAttribute('href', '/guides/mutation-testing');
});
