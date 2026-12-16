import { test, expect } from '@playwright/test';

test.describe('quality metrics guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/quality-metrics');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('is paired with its how-to', async ({ page }) => {
    const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
    await expect(pair.getByRole('link')).toHaveAttribute('href', '/guides/measure-quality-without-vanity-metrics');
  });

  test('says the example numbers are made up', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Every number in the examples on this page is made up.');
  });

  test('works out the defect detection percentage, and shows it fall when more defects turn up', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('45 ÷ (45 + 5) = 90%');
    await expect(article).toContainText('45 ÷ 60 = 75%');
  });

  test('tells good from lucky with risk coverage and escaped defects', async ({ page }) => {
    const grid = page.locator('article table').filter({ hasText: 'Many escaped defects' });
    for (const square of ['Exposed.', 'Wrong risks.', 'Lucky.', 'Good.']) await expect(grid).toContainText(square);
  });

  test('keeps the DORA metrics apart from DORA, the EU regulation', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/dora-for-testers"]')).toHaveText('DORA, the EU regulation');
  });

  test('links to the pages that explain each metric', async ({ page }) => {
    for (const slug of [
      'risk-based-testing', 'tests-from-requirements', 'statement-and-branch-coverage', 'mutation-testing', 'flaky-tests',
      'faster-quality-gates', 'severity-and-priority', 'slis-slos-and-error-budgets', 'no-tests-removed',
    ]) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeVisible();
    }
  });
});
