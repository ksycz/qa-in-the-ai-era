import { test, expect } from '@playwright/test';

test.describe('giving and receiving feedback guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/giving-and-receiving-feedback');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('is paired with its how-to', async ({ page }) => {
    const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
    await expect(pair.getByRole('link')).toHaveAttribute('href', '/guides/give-feedback-with-sbi');
  });

  test('says every example of feedback is made up', async ({ page }) => {
    await expect(page.locator('article')).toContainText('This story and every example of feedback on this page are made up.');
  });

  test('gives the research with its limits', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('607 effect sizes from 23,663 observations');
    await expect(article).toContainText('in more than a third of the cases it made performance worse');
    await expect(article).toContainText('the copy of the abstract we read is damaged at the fraction');
    await expect(article).toContainText('could not check it against a clean copy');
    await expect(article).toContainText('None of them is about software testers or about people working with coding agents.');
    await expect(article).toContainText('The evidence on praise is mixed.');
  });

  test('explains the three parts of the model with the source words', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: 'What CCL says' });
    await expect(table.locator('tbody tr')).toHaveCount(3);
    for (const part of ['Situation', 'Behaviour', 'Impact']) {
      await expect(table.locator('tbody tr td:first-child').filter({ hasText: part })).toHaveCount(1);
    }
    await expect(table).toContainText('Describe the actual, observable behavior. Keep to the facts.');
    await expect(page.locator('article')).toContainText('name the study, so we could not check it.');
  });

  test('has a section for each part of the topic', async ({ page }) => {
    for (const name of [
      'Situation, behaviour, impact', 'Why behaviour, and not the person', 'Feedback in a code review',
      'A review comment or a conversation', 'Feedback on how someone works with an agent',
      'Feedback to an agent is something else', 'Receiving feedback',
    ]) {
      await expect(page.getByRole('heading', { level: 3, name, exact: true })).toBeVisible();
    }
  });

  test('marks the part on working with agents as the author reasoning', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('We found no published guidance on it.');
    const table = article.locator('table').filter({ hasText: 'What you can observe' });
    await expect(table.locator('tbody tr')).toHaveCount(5);
  });

  test('lists eight numbered sources and says which were read as abstracts', async ({ page }) => {
    const sources = page.locator('article table').filter({ hasText: 'What it supports' });
    await expect(sources.locator('tbody tr')).toHaveCount(8);
    await expect(sources.locator('tbody tr').filter({ hasText: 'Abstract only.' })).toHaveCount(3);
  });

  test('links to the pages it builds on', async ({ page }) => {
    for (const slug of [
      'give-feedback-with-sbi', 'rules-for-agents-in-the-team', 'reviewing-ai-written-tests', 'mistakes-in-ai-written-tests',
      'write-team-rules-for-agents', 'set-up-agents-md-and-hooks',
    ]) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeVisible();
    }
  });
});
