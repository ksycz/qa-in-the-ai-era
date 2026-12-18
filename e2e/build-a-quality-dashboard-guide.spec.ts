import { test, expect } from '@playwright/test';

test.describe('build and read a quality dashboard guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/build-a-quality-dashboard');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Decide what goes on the page', 'Build the page', 'Read it, and keep it honest',
      'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('is a how-to with no pair, and points to the two metrics pages', async ({ page }) => {
    await expect(page.locator('article .format')).toHaveText('How-to');
    await expect(page.getByRole('complementary', { name: 'The other half of this topic' })).toHaveCount(0);
    const article = page.locator('article');
    await expect(article.locator('a[href="/guides/quality-metrics"]').first()).toBeVisible();
    await expect(article.locator('a[href="/guides/measure-quality-without-vanity-metrics"]').first()).toBeVisible();
  });

  test('says what is from the lab and that its numbers are synthetic', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('The numbers it shows are synthetic');
    await expect(article).toContainText('The teams in it are made up too.');
  });

  test('lists the four tiles with the change that counts as steady', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: 'A change this small is' });
    for (const tile of ['Change failure rate', 'Tier 1 escaped defects', 'Feedback time', 'Tier 1 Risk Coverage']) {
      await expect(table).toContainText(tile);
    }
  });

  test('shows the lab tiles with counts, a direction word and the value before', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: '2 defects in 199 releases' });
    await expect(table).toContainText('15 of 199 releases');
    await expect(table).toContainText('▲ better · was 9.9% in the 4 weeks before');
    await expect(table).toContainText('▼ worse · was 8.5 min in the 4 weeks before');
    await expect(table).toContainText('31 of 40 risks');
  });

  test('shows the lab code for a tile and for the box that is never empty', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('function tile(h: Headline, data: DashboardData)');
    await expect(article).toContainText('always has a filled "What isn’t working" box');
  });

  test('puts one made-up team in each box, and does not rank them', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: 'Escaped per 100 releases' });
    for (const box of ['Good', 'Lucky', 'Exposed', 'Wrong risks']) {
      await expect(table.getByRole('cell', { name: box, exact: true })).toHaveCount(1);
    }
  });

  test('explains how the page gets misread and gamed', async ({ page }) => {
    const article = page.locator('article');
    await expect(article.locator('table').filter({ hasText: 'The misreading' })).toContainText('No data looks like');
    await expect(article.locator('table').filter({ hasText: 'Where it lives in the lab' })).toContainText('Widen a steady band');
  });

  test('warns that a GitHub Pages site is public', async ({ page }) => {
    await expect(page.locator('article')).toContainText('are publicly available on the internet, even if the repository for the site is private');
  });

  test('keeps the DORA metrics apart from DORA, the EU regulation', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/dora-for-testers"]')).toHaveText('DORA, the EU regulation');
  });
});
