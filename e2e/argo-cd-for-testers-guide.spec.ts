import { test, expect } from '@playwright/test';

test.describe('Argo CD for testers guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/argo-cd-for-testers');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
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
});
