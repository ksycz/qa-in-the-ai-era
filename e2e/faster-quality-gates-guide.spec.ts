import { test, expect } from '@playwright/test';

test.describe('faster quality gates guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/faster-quality-gates');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('warns against cancelling runs on main and skipped required checks', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('Cancelling runs on main');
    await expect(article).toContainText(/remain in a .Pending. state/);
  });

  test('quotes the lab concurrency comment at the current pin', async ({ page }) => {
    await expect(page.locator('article')).toContainText(/on a PR, a new push cancels the PR['’]s older run/);
  });

  test('links to its how-to and the tests-kept guide', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/speed-up-a-quality-gate"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/no-tests-removed"]').first()).toBeVisible();
  });
  test('says the lab sets a timeout on every job', async ({ page }) => {
    await expect(page.locator('article')).toContainText('The golden path sets one on every job, from 2 to 15 minutes');
  });
});
