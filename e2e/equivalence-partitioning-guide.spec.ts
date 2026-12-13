import { test, expect } from '@playwright/test';

test.describe('equivalence partitioning guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/equivalence-partitioning');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('explains Each Choice coverage and defect masking', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: 'Each Choice coverage' })).toBeVisible();
    await expect(page.locator('article')).toContainText('one defect prevents the detection of another');
    await expect(page.locator('article')).toContainText('one table of partitions runs against both endpoints');
  });

  test('links to the how-to and to boundary value testing', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-equivalence-partition-tests"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/boundary-value-testing"]').first()).toBeVisible();
  });
});
