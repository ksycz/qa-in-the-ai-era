import { test, expect } from '@playwright/test';

test.describe('quality gates in Bitbucket Cloud guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/quality-gates-in-bitbucket-cloud');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/set-up-merge-checks-in-bitbucket-cloud"]').first()).toBeVisible();
  });

  test('says merge checks only block on Premium', async ({ page }) => {
    await expect(page.locator('article')).toContainText('On the Free and Standard plans, merge checks only warn.');
  });

  test('says write access is the bypass', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Write access on main is the bypass');
  });

  test('says N must equal every status a pull request run sends', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Set N to exactly the number of statuses a full pull request run sends.');
  });

  test('warns that overlapping restrictions add up', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Named users and groups from every matching restriction add up.');
  });
});
