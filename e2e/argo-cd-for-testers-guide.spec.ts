import { test, expect } from '@playwright/test';

test.describe('Argo CD for testers guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/argo-cd-for-testers');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the how-to for checking a deployment', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/check-a-deployment-in-argo-cd"]').first()).toBeVisible();
  });

  test('says health is not inherited from child resources', async ({ page }) => {
    await expect(page.locator('article')).toContainText('is not necessarily affected by the health of its Pods');
  });

  test('says a Job that exits 0 passes the hook phase', async ({ page }) => {
    await expect(page.locator('article')).toContainText('A Job that exits with 0 marks the phase as successful');
  });

  test('says rollback is blocked while automated sync is on', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Rollback cannot be performed against an application with automated sync enabled.');
  });

  test('shows the lab files at their pinned commits', async ({ page }) => {
    const article = page.locator('article');
    await expect(article.locator('a[href*="/release-demo-gitops/blob/60fa4acfcbf4c29ca77dad1f4dfc5d9ae591afc1/argocd/release-demo-prod.yaml#L11-L25"]')).toBeVisible();
    await expect(article).toContainText('targetRevision: main');
    await expect(article).toContainText('JSON.stringify({ status: "ok", version })');
  });

  test('says the lab has no hooks, and was not run', async ({ page }) => {
    await expect(page.locator('article')).toContainText('The lab has no PreSync or PostSync hooks');
    await expect(page.locator('article')).toContainText('run the setup for this page');
  });

  test('says verified means only Healthy when a Kargo Stage defines no verification', async ({ page }) => {
    await expect(page.locator('article')).toContainText('successful verification is implicitly contingent on the Applications reaching a Healthy state');
  });
});
