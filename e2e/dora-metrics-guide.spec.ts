import { test, expect } from '@playwright/test';

test.describe('DORA metrics guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/dora-metrics');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('says the example numbers are made up', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Every number in the examples on this page is made up.');
  });

  test('keeps the DORA metrics apart from DORA, the EU regulation', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/dora-for-testers"]').first()).toHaveText('DORA, the EU regulation');
  });

  test('lists the five metrics in their two groups', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: 'In plain words' });
    for (const metric of ['Change lead time', 'Deployment frequency', 'Failed deployment recovery time', 'Change fail rate', 'Deployment rework rate']) {
      await expect(table).toContainText(metric);
    }
    await expect(table.getByRole('cell', { name: 'Throughput', exact: true })).toHaveCount(3);
    await expect(table.getByRole('cell', { name: 'Instability', exact: true })).toHaveCount(2);
  });

  test('works out the example month', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('Its change lead time is 29 hours.');
    await expect(article).toContainText('3 ÷ 20 = 15%');
    await expect(article).toContainText('2 ÷ 20 = 10%');
  });

  test('reports the AI finding as an association', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('a 1.5% decrease in delivery throughput and a 7.2% decrease in delivery stability');
    await expect(article).toContainText('It is also an average over many teams, and may not be true for yours.');
  });

  test('links to the pages a tester can act on', async ({ page }) => {
    for (const slug of [
      'faster-quality-gates', 'flaky-tests', 'pull-request-size', 'smoke-tests', 'tests-from-requirements', 'risk-based-testing',
      'mutation-testing', 'quality-metrics', 'measure-quality-without-vanity-metrics', 'set-up-a-pull-request-size-check',
    ]) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeVisible();
    }
  });
});
