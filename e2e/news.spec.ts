import { test, expect } from '@playwright/test';

test('the news page says it is about AI and QA', async ({ page }) => {
  await page.goto('/news');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI + QA news');
  await expect(page).toHaveTitle(/^AI \+ QA news/);
});

test('news lists all items newest first, each marked as an AI summary', async ({ page }) => {
  await page.goto('/news');
  const items = page.locator('article.news-item');
  await expect(items).toHaveCount(3);
  await expect(items.locator('h2')).toHaveText(['Fixture news item 1', 'Fixture news item 3', 'Fixture news item 2']);
  for (const i of await items.all()) await expect(i).toContainText('AI summary');
});

test('category page lists only that category and marks the current filter', async ({ page }) => {
  await page.goto('/news/agents');
  await expect(page.locator('article.news-item')).toHaveCount(1);
  await expect(page.getByRole('navigation', { name: 'News categories' }).getByRole('link', { name: 'Agents' })).toHaveAttribute('aria-current', 'page');
});

test('external links open safely', async ({ page }) => {
  await page.goto('/news');
  const a = page.getByRole('link', { name: 'Fixture news item 1' });
  await expect(a).toHaveAttribute('rel', /noopener/);
  await expect(a).toHaveAttribute('href', 'https://example.com/news-1');
});

test('empty category shows the empty state', async ({ page }) => {
  await page.goto('/news/practices');
  await expect(page.getByText('No news yet.')).toBeVisible();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the filter works as plain links', async ({ page }) => {
    await page.goto('/news');
    await page.getByRole('link', { name: 'Research' }).click();
    await expect(page).toHaveURL(/\/news\/research\/?$/);
    await expect(page.locator('article.news-item')).toHaveCount(1);
  });
});

test('every news item links to its source, by name', async ({ page }) => {
  await page.goto('/news');
  for (const item of await page.locator('article.news-item').all()) {
    const href = await item.locator('h2 a').getAttribute('href');
    const source = item.getByRole('link', { name: /Read the source/ });
    await expect(source).toHaveAttribute('href', href!);
    await expect(source).toHaveAttribute('rel', /noopener/);
  }
});
