import { test, expect } from '@playwright/test';

test.describe('reviewing AI-written tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/reviewing-ai-written-tests');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('is paired with its how-to', async ({ page }) => {
    const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
    await expect(pair.getByRole('link')).toHaveAttribute('href', '/guides/set-up-review-of-ai-written-tests');
  });

  test('says the story and the example numbers are made up', async ({ page }) => {
    await expect(page.locator('article')).toContainText('This story and every number in the examples on this page are made up.');
  });

  test('asks the three questions and says who can answer each', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: 'Who can answer it' });
    for (const question of ['1. Does the test come from the requirement?', '2. Would it fail on a bug?', '3. Was anything weakened or skipped?']) {
      await expect(table).toContainText(question);
    }
    await expect(table).toContainText('A person who reads the test next to the requirement.');
  });

  test('explains independence with the four cases for agents', async ({ page }) => {
    const article = page.locator('article');
    for (const text of [
      'The agent that wrote the code also writes the tests.', 'The person who ran the agent reviews the result.',
      'A second agent reviews.', 'A colleague who did not run the agent reads the tests next to the requirement.',
    ]) {
      await expect(article).toContainText(text);
    }
  });

  test('separates what a tool can tell from what a person has to judge', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: 'A person has to judge' });
    await expect(table).toContainText('Where an expected value came from');
    await expect(table).toContainText('A change to the code that no test noticed');
  });

  test('links to the pages that go deeper', async ({ page }) => {
    for (const slug of [
      'review-agent-written-unit-tests', 'mistakes-in-ai-written-tests', 'tests-from-requirements', 'mutation-testing',
      'no-tests-removed', 'pull-request-size', 'agents-md-vs-hooks',
    ]) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeVisible();
    }
  });
});
