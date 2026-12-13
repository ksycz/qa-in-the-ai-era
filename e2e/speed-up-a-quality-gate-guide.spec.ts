import { test, expect } from '@playwright/test';

test.describe('speed up a quality gate guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/speed-up-a-quality-gate');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Make the gate faster', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('shows the real timings table with the end-to-end median', async ({ page }) => {
    const row = page.locator('article table tr', { hasText: 'Stage 3 · End to end' });
    await expect(row).toContainText('35 s');
  });

  test('gives main its own concurrency key', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText("github.ref == 'refs/heads/main' && github.run_id");
    await expect(article).toContainText('By default a group holds at most one running and one pending run');
  });

  test('shows mutation testing on the critical path when source code changes', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('the Evidence job took 42-48 s');
    await expect(article).toContainText(/In run 49108875038.*finished after End to end/);
  });

  test('links to its concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/faster-quality-gates"]').first()).toBeVisible();
  });
  test('quotes the lab e2e test time at the current pin', async ({ page }) => {
    await expect(page.locator('article')).toContainText('the end-to-end tests themselves take 2-6 s');
  });
});
