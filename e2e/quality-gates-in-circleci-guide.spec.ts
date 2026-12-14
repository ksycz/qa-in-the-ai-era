import { test, expect } from '@playwright/test';

test.describe('quality gates in CircleCI guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/quality-gates-in-circleci');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the how-to for setting up the gate', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/set-up-a-quality-gate-in-circleci"]').first()).toBeVisible();
  });

  test('says a filtered-out job is ignored as a dependency', async ({ page }) => {
    await expect(page.locator('article')).toContainText('A filtered-out job is ignored by the jobs that require it');
  });

  test('says security groups do not work on Bitbucket', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Security groups do not work on Bitbucket');
  });

  test('says the last gate job adds one to the Bitbucket build count', async ({ page }) => {
    await expect(page.locator('article')).toContainText('adds one to the count');
  });
});
