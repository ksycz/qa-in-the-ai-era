import { test, expect } from '@playwright/test';

const PIN = 'https://github.com/ksycz/quality-golden-path/blob/cf64fa337d66f0deff1476cf5c2d4d48d65d8818/';

test.describe('test a new feature guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/test-a-new-feature');
  });

  test('renders in the drafts build', async ({ page }) => {
    await expect(page.locator('article h1')).toHaveText('Test a new feature, start to finish');
  });

  test('follows the how-to skeleton, with one heading per step in order', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'The steps', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
    await expect(page.locator('article h3')).toHaveText([
      '1. Write the requirement from the request',
      '2. Add the risks',
      '3. Generate tests from the requirement, before any code',
      '4. Run them and watch them fail',
      '5. Review the generated tests as a QA reviewer',
      '6. Settle the open questions with the requirement\'s owner',
      '7. Implement',
      '8. Run every gate',
      '9. Open the pull request',
    ]);
  });

  test('lab snippets link to the lab pin after PR 65 merged', async ({ page }) => {
    const views = page.locator('article a.view');
    await expect(views.first()).toHaveAttribute('href', new RegExp(`^${PIN.replace(/[.]/g, '\\.')}`));
    await expect(page.locator(`article a.view[href^="${PIN}tests/transfer-api.test.ts"]`)).toHaveCount(1);
    await expect(page.locator('article a[href="https://github.com/ksycz/quality-golden-path/pull/65"]').first()).toBeVisible();
  });

  test('the record: 14 green with no code, and the card-like reference', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('14 passed with no code at all.');
    await expect(article).toContainText('RF18 5390 0754 7034');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table').first().locator('a');
    await expect(sources).toHaveCount(4);
    for (const href of await sources.evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) {
      expect(href).toMatch(/^https:\/\//);
    }
  });

  test('links the related guides', async ({ page }) => {
    for (const slug of [
      'write-testable-requirements', 'tests-from-requirements', 'review-agent-written-unit-tests', 'boundary-value-testing',
      'equivalence-partitioning', 'property-based-tests', 'mutation-testing', 'no-real-payment-data',
      'set-up-risk-based-testing', 'pull-request-size', 'flaky-tests',
    ]) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeAttached();
    }
  });
});
