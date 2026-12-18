import { test, expect } from '@playwright/test';

test.describe('rules for agents in the team guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/rules-for-agents-in-the-team');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('is paired with its how-to', async ({ page }) => {
    const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
    await expect(pair.getByRole('link')).toHaveAttribute('href', '/guides/write-team-rules-for-agents');
  });

  test('says the opening story is made up', async ({ page }) => {
    await expect(page.locator('article')).toContainText('This story is made up.');
  });

  test('has a section for each of the four decisions', async ({ page }) => {
    for (const name of [
      'Decision 1: what an agent may do alone', 'Decision 2: what a person reviews',
      'Decision 3: who approves a Tier 1 change', 'Decision 4: how an agent-written change is marked',
    ]) {
      await expect(page.getByRole('heading', { level: 3, name })).toBeVisible();
    }
  });

  test('sorts the agent actions into three levels', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: 'Examples from the lab' });
    await expect(table.locator('tbody tr')).toHaveCount(3);
    for (const level of ['Alone', 'Asks first', 'Never']) {
      await expect(table.locator('tbody tr td:first-child').filter({ hasText: level })).toHaveCount(1);
    }
    await expect(table).toContainText('Merging a pull request.');
  });

  test('labels the approval and marking decisions as one team choice', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('Decisions 3 and 4 are policy.');
    await expect(article).toContainText('This is the lab');
    await expect(article).toContainText('choice, not a standard.');
    await expect(article).toContainText('The demo doesn');
  });

  test('quotes the rule about the person who ran the agent and what GitHub enforces', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('author and does not approve it.');
    await expect(article).toContainText('Pull request authors cannot approve their own pull requests');
  });

  test('says no check reads the agent-written line', async ({ page }) => {
    await expect(page.locator('article')).toContainText('no check in the lab reads it');
  });

  test('lists eight numbered sources', async ({ page }) => {
    const sources = page.locator('article table').filter({ hasText: 'What it supports' });
    await expect(sources.locator('tbody tr')).toHaveCount(8);
  });

  test('links to the pages it builds on', async ({ page }) => {
    for (const slug of [
      'write-team-rules-for-agents', 'agents-md-vs-hooks', 'a-guard-for-the-agent', 'reviewing-ai-written-tests', 'risk-based-testing',
    ]) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeVisible();
    }
  });
});
