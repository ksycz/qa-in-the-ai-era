import { test, expect } from '@playwright/test';

test.describe('check a deployment in Argo CD guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/check-a-deployment-in-argo-cd');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Step by step', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('links to its concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/argo-cd-for-testers"]').first()).toBeVisible();
  });

  test('marks the examples as illustrations', async ({ page }) => {
    await expect(page.locator('article')).toContainText('The examples are illustrations.');
  });

  test('waits for synced and healthy with a time limit', async ({ page }) => {
    await expect(page.locator('article')).toContainText('argocd app wait my-app --sync --health --timeout 600');
  });

  test('runs the smoke test as a PostSync hook', async ({ page }) => {
    await expect(page.locator('article')).toContainText('argocd.argoproj.io/hook: PostSync');
  });
});
