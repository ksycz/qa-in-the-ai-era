import { test, expect } from '@playwright/test';

test.describe('check a deployment in Argo CD guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/check-a-deployment-in-argo-cd');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Step by step', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to its concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/argo-cd-for-testers"]').first()).toBeVisible();
  });

  test('says the hooks are illustrations and nothing was run', async ({ page }) => {
    await expect(page.locator('article')).toContainText('The lab has no PreSync or PostSync hooks.');
    await expect(page.locator('article')).toContainText('nothing on this page was run against a cluster, the lab included');
  });

  test('waits for synced and healthy with a time limit', async ({ page }) => {
    await expect(page.locator('article')).toContainText('argocd app wait my-app --sync --health --timeout 600');
  });

  test('runs the smoke test as a PostSync hook', async ({ page }) => {
    await expect(page.locator('article')).toContainText('argocd.argoproj.io/hook: PostSync');
  });

  test('compares the running version with the tag in Git', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('curl -s http://localhost:8082/health');
    await expect(article).toContainText('tag: 0.2.0');
    await expect(article.locator('a[href*="/release-demo-gitops/blob/60fa4acfcbf4c29ca77dad1f4dfc5d9ae591afc1/env/staging/values.yaml#L4-L5"]')).toBeVisible();
  });

  test('asks whether a Kargo Stage defines a verification', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Does the Stage define verification?');
  });

  test('warns that the wait can end on the old version', async ({ page }) => {
    await expect(page.locator('article')).toContainText('The wait can end too early.');
  });
});
