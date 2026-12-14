import { test, expect } from '@playwright/test';

test.describe('set up a quality gate in CircleCI guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-a-quality-gate-in-circleci');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Step by step', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to its concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/quality-gates-in-circleci"]').first()).toBeVisible();
  });

  test('marks the config as an illustration', async ({ page }) => {
    await expect(page.locator('article')).toContainText('This config is an illustration.');
  });

  test('ends with a no-op gate job that reports its own status', async ({ page }) => {
    await expect(page.locator('article')).toContainText('ci/circleci: quality/gate');
  });

  test('sets the Bitbucket build count to every status a run sends', async ({ page }) => {
    await expect(page.locator('article')).toContainText('minimum to 6');
  });

  test('uses a Node 26 image, as the lab .nvmrc does', async ({ page }) => {
    await expect(page.locator('article')).toContainText('cimg/node:26.15');
  });
});
