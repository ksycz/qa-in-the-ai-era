import { test, expect } from '@playwright/test';

test.describe('mistakes in AI-written tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/mistakes-in-ai-written-tests');
  });

  test('has the sections in order, ending with the review checklist', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'The mistakes', 'What changes with AI', 'Review checklist', 'Sources',
    ]);
  });

  test('lists the ten mistakes in order', async ({ page }) => {
    await expect(page.locator('article h3')).toHaveText([
      /^1\. The expected value is copied from the code/,
      /^2\. The assertion never runs/,
      /^3\. The test checks a promise, not the page/,
      /^4\. A mock replaces the rule being tested/,
      /^5\. Many tests, only easy cases/,
      /^6\. The name promises more than the test checks/,
      /^7\. Fragile selectors and fixed waits/,
      /^8\. Tests that depend on each other/,
      /^9\. An option that doesn.t exist/,
      /^10\. The test was weakened to get green/,
    ]);
  });

  test('every mistake says how to spot it, what catches it and where to read more', async ({ page }) => {
    for (const label of ['How to spot it:', 'What catches it:', 'Read more:']) {
      await expect(page.locator('article li strong').getByText(label, { exact: true })).toHaveCount(10);
    }
  });

  test('shows a bad and a fixed example, and a diff for the weakened test', async ({ page }) => {
    const titles = page.locator('article .expressive-code .title');
    await expect(titles.filter({ hasText: /^Bad/ })).toHaveCount(10);
    await expect(titles.filter({ hasText: /^Fixed/ })).toHaveCount(9);
    await expect(page.locator('article')).toContainText('expect(shippingFee(5000)).toBeLessThanOrEqual(499);');
  });

  test('says people make these mistakes too, and gives no frequency', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('People make every mistake on this page too.');
    await expect(article).toContainText('how often each one happens');
  });

  test('every internal link in the page resolves to a built page', async ({ page, request }) => {
    const hrefs = [...new Set(await page.locator('article a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!)))];
    expect(hrefs.length).toBeGreaterThanOrEqual(10);
    for (const href of hrefs) {
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });
});
