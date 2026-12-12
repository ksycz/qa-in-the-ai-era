import { test, expect } from '@playwright/test';

test.describe('definition of tested guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/definition-of-tested');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI',
      'Quality does not end with the release', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('sets the Definition of tested apart from its neighbours', async ({ page }) => {
    const row = page.locator('table tr', { hasText: 'Can we start this story?' });
    await expect(row).toContainText('Definition of Ready');
    await expect(page.locator('article')).toContainText('testers call it exit criteria');
  });

  test('says quality goes on after the release', async ({ page }) => {
    await expect(page.locator('article')).toContainText('In the golden path lab, none of this is built yet.');
    await expect(page.locator('article')).toContainText('Report coverage; gate on evidence that tests catch bugs.');
  });

  test('links to the how-to for the template and the lab', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-a-definition-of-tested"]').first()).toBeVisible();
  });
});
