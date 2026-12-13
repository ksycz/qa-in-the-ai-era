import { test, expect } from '@playwright/test';

test.describe('write equivalence partition tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-equivalence-partition-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Write the tests', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('maps every partition to a row and checks by deleting a branch', async ({ page }) => {
    await expect(page.locator('article')).toContainText('C2 is ana-2');
    await expect(page.locator('article')).toContainText("describe.each(endpoints)");
    await expect(page.locator('article h3', { hasText: 'delete a branch and see which row fails' })).toBeVisible();
  });

  test('links back to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/equivalence-partitioning"]').first()).toBeVisible();
  });
});
