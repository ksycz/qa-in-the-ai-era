import { test, expect } from '@playwright/test';

test.describe('review agent-written unit tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/review-agent-written-unit-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Review the tests', 'Worked example: a real agent-written change', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('has the checklist steps in order', async ({ page }) => {
    await expect(page.locator('article h3')).toHaveText([
      /^1\. Does each test fail if the code is wrong/,
      /^2\. Where did each expected value come from/,
      /^3\. What is mocked/,
      /^4\. Does every test assert something specific/,
      /^5\. Run a mutation tool on the changed code/,
      /^6\. Leave review comments/,
    ]);
  });

  test('the worked example runs mutation testing on the changed file', async ({ page }) => {
    await expect(page.locator('article')).toContainText('npx stryker run --mutate');
  });

  test('the worked example is lab PR 9 and its surviving mutant', async ({ page }) => {
    const article = page.locator('article');
    await expect(article.locator('a[href="https://github.com/ksycz/quality-golden-path/pull/9"]').first()).toBeVisible();
    await expect(article).toContainText('75.00%');
    await expect(article).toContainText('if (amountCents < MAX_SINGLE_TRANSFER_CENTS)');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/unit-tests"]').first()).toBeVisible();
  });
});
