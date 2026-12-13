import { test, expect } from '@playwright/test';

test.describe('read and write a GitHub Actions workflow guide (draft)', () => {
  test.beforeEach(async ({ page }) => {
    const response = await page.goto('/guides/read-and-write-a-github-actions-workflow');
    expect(response?.status()).toBe(200);
  });

  test('renders in the drafts build', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Read and write a GitHub Actions workflow');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Read, then change a workflow', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
    await expect(page.locator('article h3').filter({ hasText: /^\d\. / })).toHaveText([
      '1. Read a real workflow, line by line',
      '2. Add a second job that runs in parallel',
      '3. Make a third job wait with needs',
      '4. Add a small matrix',
      '5. Read the run in the Actions tab',
    ]);
  });

  test('links to its concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/github-actions-basics"]').first()).toBeVisible();
  });

  test('every lab snippet links to a pinned commit', async ({ page }) => {
    const views = page.locator('article a.view');
    await expect(views).toHaveCount(7);
    for (const href of await views.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
      expect(href).toMatch(/^https:\/\/github\.com\/ksycz\/[\w-]+\/blob\/[0-9a-f]{40}\/\.github\/workflows\/[\w-]+\.yml#L\d+-L\d+$/);
    }
  });

  test('the walk-through shows the real permissions and needs lines', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('contents: read');
    await expect(article).toContainText('needs: [changes, packages]');
    await expect(article).toContainText('suite: [e2e, api, visual]');
  });

  test('every source links out to GitHub Docs', async ({ page }) => {
    const links = page.locator('article table').last().locator('a');
    await expect(links).toHaveCount(5);
    for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
      expect(href).toMatch(/^https:\/\/docs\.github\.com\/en\//);
    }
  });

  test('explains the job timeout the lab snippet now shows', async ({ page }) => {
    await expect(page.locator('article')).toContainText('timeout-minutes: 5 makes GitHub cancel the job after 5 minutes; the default is 360');
  });
});
