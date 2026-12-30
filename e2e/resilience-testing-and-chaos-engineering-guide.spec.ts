import { test, expect } from '@playwright/test';

test.describe('resilience testing and chaos engineering guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/resilience-testing-and-chaos-engineering');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('keeps the EU regulation apart from the technique', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Two meanings of one word.');
    await expect(page.locator('article a[href="/guides/dora-for-testers"]').first()).toBeVisible();
  });

  test('lists five faults to test first', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: 'What to look for' });
    await expect(table.locator('tbody tr')).toHaveCount(5);
  });

  test('the answers look the same with and without the restart', async ({ page }) => {
    const rows = page.locator('article table').filter({ hasText: 'Left today' }).locator('tbody tr');
    await expect(rows).toHaveCount(2);
    for (const row of await rows.all()) {
      await expect(row.locator('td').nth(1)).toHaveText('approved, €4,000.00 left');
      await expect(row.locator('td').nth(2)).toHaveText('€4,000.00');
    }
  });

  test('the total that survives shows the double transfer', async ({ page }) => {
    const rows = page.locator('article table').filter({ hasText: 'Total sent today' }).locator('tbody tr');
    await expect(rows.nth(0)).toContainText('€1,000.00');
    await expect(rows.nth(1)).toContainText('€2,000.00');
    await expect(page.locator('article')).toContainText('The hypothesis is false.');
  });

  test('says it is a known limit of a demo and what the lab does not have', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('This is a known limit of a demo, not a hidden bug.');
    await expect(article).toContainText('it has no test for a restart');
    await expect(article).toContainText('on the lab’s roadmap and isn’t built');
  });

  test('puts production last', async ({ page }) => {
    const rungs = page.locator('article table').filter({ hasText: 'What you need first' }).locator('tbody tr');
    await expect(rungs).toHaveCount(3);
    await expect(rungs.last()).toContainText('An experiment in production');
    await expect(page.locator('article')).toContainText('An agent doesn’t start an experiment in production.');
  });

  test('shows the lab code at a pinned commit', async ({ page }) => {
    const links = page.locator('article .snippet a.view');
    await expect(links).toHaveCount(2);
    for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) {
      expect(href).toMatch(/quality-golden-path\/blob\/[0-9a-f]{40}\//);
    }
  });

  test('lists seven numbered sources', async ({ page }) => {
    const sources = page.locator('article table').filter({ hasText: 'What it supports' });
    await expect(sources.locator('tbody tr')).toHaveCount(7);
  });
});
