import { test, expect } from '@playwright/test';

test.describe('unit tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/unit-tests');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('names both schools and the test doubles', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('Classical');
    await expect(article).toContainText('Mockist');
    for (const kind of ['Dummy', 'Stub', 'Spy', 'Mock', 'Fake']) {
      await expect(article.locator('table').first()).toContainText(kind);
    }
  });

  test('says tautological tests take the expected value from the code', async ({ page }) => {
    await expect(page.locator('article')).toContainText(/tautological/);
  });

  test('marks the pyramid or trophy stance as the author\'s reasoning', async ({ page }) => {
    await expect(page.locator('article')).toContainText(/fewer, wider tests\. \(Author.s reasoning\.\)/);
  });

  test('links to the how-to and the unit test-type card', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/review-agent-written-unit-tests"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/test-types/unit"]').first()).toBeVisible();
  });
});
