import { test, expect } from '@playwright/test';

test.describe('hiring QA engineers guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/hiring-qa-engineers');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('is paired with its how-to', async ({ page }) => {
    const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
    await expect(pair.getByRole('link')).toHaveAttribute('href', '/guides/run-a-structured-qa-interview');
  });

  test('says the story is made up and the page is not legal advice', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('This story is made up.');
    await expect(article).toContainText('This page is not legal advice.');
    await expect(article).toContainText('differs by country');
  });

  test('shows the old and the revised estimates side by side', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: 'General mental ability test' });
    await expect(table.locator('tbody tr')).toHaveCount(5);
    const row = (name: string) => table.locator('tbody tr').filter({ has: page.locator('td:first-child', { hasText: new RegExp(`^${name}$`) }) });
    await expect(row('Structured interview')).toContainText('0.51');
    await expect(row('Structured interview')).toContainText('0.42');
    await expect(row('Work sample test')).toContainText('0.54');
    await expect(row('Work sample test')).toContainText('0.33');
    await expect(row('Unstructured interview')).toContainText('0.19');
  });

  test('says what changed and how far to trust the numbers', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('Every estimate went down.');
    await expect(article).toContainText('The order changed.');
    await expect(article).toContainText('.42, plus or minus .24');
    await expect(article).toContainText('None of the studies we read is about software testers.');
    await expect(article).toContainText('We read the 1998 paper as an abstract only.');
  });

  test('says the sources disagree on the fairness of work samples', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('The sources disagree on fairness.');
    await expect(article).toContainText('Both are averages over other jobs in the United States.');
  });

  test('marks the skills section as the author reasoning', async ({ page }) => {
    const article = page.locator('article');
    await expect(page.getByRole('heading', { level: 3, name: 'The skills to test for now that agents write code' })).toBeVisible();
    await expect(article).toContainText('We found no selection research on testers who work with coding agents.');
    const table = article.locator('table').filter({ hasText: 'How to see it in a candidate' });
    await expect(table.locator('tbody tr')).toHaveCount(6);
  });

  test('lists six numbered sources and says which were read as abstracts', async ({ page }) => {
    const sources = page.locator('article table').filter({ hasText: 'What it supports' });
    await expect(sources.locator('tbody tr')).toHaveCount(6);
    await expect(sources.locator('tbody tr').filter({ hasText: 'Abstract only.' })).toHaveCount(2);
    await expect(sources.locator('tbody tr').filter({ hasText: 'full text read' })).toHaveCount(1);
  });

  test('links to the pages it builds on', async ({ page }) => {
    for (const slug of [
      'run-a-structured-qa-interview', 'skills-and-tools-for-qa-with-ai', 'reviewing-ai-written-tests', 'rules-for-agents-in-the-team',
      'mistakes-in-ai-written-tests',
    ]) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeVisible();
    }
  });
});
