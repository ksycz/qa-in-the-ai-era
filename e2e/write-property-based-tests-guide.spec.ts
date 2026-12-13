import { test, expect } from '@playwright/test';

test.describe('write property-based tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-property-based-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Write the properties', 'In the lab', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('has the five steps in order', async ({ page }) => {
    await expect(page.locator('article h3').filter({ hasText: /^\d\./ })).toHaveText([
      /^1\. Find the properties/, /^2\. Write one with fast-check/, /^3\. Reproduce a failure/, /^4\. Set the run count/, /^5\. Check it works/,
    ]);
  });

  test('says fast-check runs 100 times by default', async ({ page }) => {
    await expect(page.locator('article')).toContainText('fast-check runs each property 100 times by default');
    await expect(page.locator('article')).toContainText('The golden path lab uses the second policy');
  });

  test('links to its concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/property-based-tests"]').first()).toBeVisible();
  });
});
