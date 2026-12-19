import { test, expect } from '@playwright/test';

test.describe('give feedback with SBI guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/give-feedback-with-sbi');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Prepare', 'Give it', 'Receive it', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('is paired with the concept page', async ({ page }) => {
    const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
    await expect(pair.getByRole('link')).toHaveAttribute('href', '/guides/giving-and-receiving-feedback');
  });

  test('says what is made up, what is from a source and what was not measured', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('every example of feedback on this page, weak or rewritten.');
    await expect(article).toContainText('We found no published guidance on that part.');
    await expect(article).toContainText('we have not measured whether feedback written this way works better in a real team');
  });

  test('has nine numbered steps', async ({ page }) => {
    for (const name of [
      '1. Decide what you have', '2. Write three lines before you speak', '3. A review comment on a weakened test',
      '4. Feedback to someone who merges agent output without reading it', '5. Feedback to someone who trusts the agent too much',
      '6. Feedback to someone who uses the agent too little', '7. Say what went well, in the same three parts',
      '8. Ask for feedback as the lead', '9. Answer the feedback you get',
    ]) {
      await expect(page.getByRole('heading', { level: 3, name })).toBeVisible();
    }
  });

  test('pairs every weak example with a rewritten one, each labelled as made up', async ({ page }) => {
    const article = page.locator('article');
    const weak = article.locator('p', { hasText: /^Weak \(made up\):$/ });
    const rewritten = article.locator('p', { hasText: /^Rewritten \(made up\):$/ });
    await expect(weak).toHaveCount(7);
    await expect(rewritten).toHaveCount(7);
  });

  test('separates feedback to a person from a rule for the agent', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: 'It goes to' });
    await expect(table.locator('tbody tr')).toHaveCount(4);
    await expect(table).toContainText('a missing rule');
    await expect(page.locator('article')).toContainText('A correction to an agent is a change to a file.');
  });

  test('shows the preparation template with the standard line', async ({ page }) => {
    const template = page.locator('article pre', { hasText: 'Could a camera have recorded it?' });
    for (const line of ['Situation:', 'Behaviour:', 'Impact:', 'Question:', 'Standard:']) {
      await expect(template).toContainText(line);
    }
  });

  test('ends the conversation examples with a question about intent', async ({ page }) => {
    const article = page.locator('article');
    await expect(article.locator('pre', { hasText: 'What does your process look like between the agent finishing' })).toBeVisible();
    await expect(article.locator('pre', { hasText: 'What would have made you doubt it?' })).toBeVisible();
    await expect(article.locator('pre', { hasText: 'What is your experience with it so far?' })).toBeVisible();
  });

  test('lists four numbered sources', async ({ page }) => {
    const sources = page.locator('article table').filter({ hasText: 'What it supports' });
    await expect(sources.locator('tbody tr')).toHaveCount(4);
  });

  test('links to the pages it builds on', async ({ page }) => {
    for (const slug of [
      'giving-and-receiving-feedback', 'mistakes-in-ai-written-tests', 'reviewing-ai-written-tests', 'rules-for-agents-in-the-team',
      'write-team-rules-for-agents', 'set-up-agents-md-and-hooks',
    ]) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeVisible();
    }
  });
});
