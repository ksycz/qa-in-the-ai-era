import { test, expect } from '@playwright/test';

test.describe('GitHub Actions basics guide (draft)', () => {
  test.beforeEach(async ({ page }) => {
    const response = await page.goto('/guides/github-actions-basics');
    expect(response?.status()).toBe(200);
  });

  test('renders in the drafts build', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('GitHub Actions basics');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('covers uses versus run, least privilege and pull_request_target', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('uses: runs an action');
    await expect(article).toContainText('permissions: contents: read');
    await expect(article).toContainText('pull_request_target');
  });

  test('links to its how-to and the next pages', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/read-and-write-a-github-actions-workflow"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/first-quality-gate"]').first()).toBeVisible();
  });

  test('every source links out to GitHub Docs', async ({ page }) => {
    const links = page.locator('article table').last().locator('a');
    await expect(links).toHaveCount(15);
    for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
      expect(href).toMatch(/^https:\/\/docs\.github\.com\/en\//);
    }
  });
});
