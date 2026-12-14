import { test, expect } from '@playwright/test';

test.describe('measure statement and branch coverage guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/measure-statement-and-branch-coverage');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Measure the coverage', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('links back to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/statement-and-branch-coverage"]').first()).toBeVisible();
  });

  test('runs the lab report with npm run coverage, a report and not a gate', async ({ page }) => {
    await expect(page.locator('article')).toContainText('The lab runs coverage with npm run coverage.');
    await expect(page.locator('article')).toContainText('a report for reviewers, not a gate');
    await expect(page.locator('article')).toContainText('npm i -D @vitest/coverage-v8');
  });

  test('reads the whole-suite report: 333 of 338 branches', async ({ page }) => {
    await expect(page.locator('article')).toContainText('That is 333 of 338 branches.');
  });
});
