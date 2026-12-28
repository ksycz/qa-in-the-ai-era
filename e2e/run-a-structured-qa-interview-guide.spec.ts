import { test, expect } from '@playwright/test';

const blob = (path: string, line: number) =>
  new RegExp(`^https://github\\.com/ksycz/quality-golden-path/blob/[0-9a-f]{40}/${path.replace(/\./g, '\\.')}#L${line}(-|$)`);

test.describe('run a structured QA interview guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/run-a-structured-qa-interview');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Prepare', 'The work-sample task', 'Run it and decide', 'Check it works, and its limits', 'Pitfalls',
      'Sources', 'See it in the lab',
    ]);
  });

  test('is paired with the concept page', async ({ page }) => {
    const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
    await expect(pair.getByRole('link')).toHaveAttribute('href', '/guides/hiring-qa-engineers');
  });

  test('says it is not legal advice and what is made up or not tried', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('This page is not legal advice.');
    await expect(article).toContainText('They are not any company');
    await expect(article).toContainText('the task and the rubrics were not used with real candidates');
  });

  test('has nine numbered steps', async ({ page }) => {
    for (const name of [
      '1. Write down what the job needs', '2. Write the questions, the same for everyone',
      '3. Write the rubric before the first interview', '4. Build the task from the job',
      '5. Decide about AI assistants, and tell candidates', '6. Write the task', '7. Score alone, then compare',
      '8. Decide from the scores, and write down why', '9. Check the process after each hire',
    ]) {
      await expect(page.getByRole('heading', { level: 3, name })).toBeVisible();
    }
  });

  test('shows the real requirement from the lab at the pinned commit', async ({ page }) => {
    const requirement = page.locator('.snippet', { hasText: 'REQ-TL-4' });
    await expect(requirement).toContainText('REQ-TL-1');
    await expect(requirement.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', blob('requirements/daily-transfer-limit.md', 20),
    );
  });

  test('labels the test file as made up and lists what is planted in it', async ({ page }) => {
    const article = page.locator('article');
    await expect(article.locator('pre', { hasText: 'Made up for this page. Not in the lab.' })).toContainText('it.skip(');
    const planted = article.locator('table').filter({ hasText: 'What the requirement says' });
    await expect(planted.locator('tbody tr')).toHaveCount(6);
    await expect(planted).toContainText('The expected value is copied from the code');
    await expect(planted).toContainText('The test was weakened to get green');
    await expect(article).toContainText('We did not run it.');
  });

  test('shows the real lab test for comparison', async ({ page }) => {
    const real = page.locator('.snippet', { hasText: 'one cent under the limit is approved' });
    await expect(real.getByRole('link', { name: /View in repo/ })).toHaveAttribute('href', blob('tests/transfer-limit.test.ts', 35));
  });

  test('takes a position on AI assistants and gives the case for the other choice', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('Our choice');
    await expect(article).toContainText('not a finding');
    await expect(article).toContainText('The case for the other choice');
    await expect(article).toContainText('it must be the same for all candidates for the role');
  });

  test('gives a three-level rubric for the task with a strong and a weak answer', async ({ page }) => {
    const article = page.locator('article');
    const rubric = article.locator('table').filter({ hasText: 'What you score' });
    await expect(rubric.locator('tbody tr')).toHaveCount(5);
    await expect(rubric.locator('thead th')).toHaveText(['What you score', '1, weak', '2, acceptable', '3, strong']);
    await expect(article).toContainText('A strong answer, in short');
    await expect(article).toContainText('A weak answer, in short');
  });

  test('lists three numbered sources', async ({ page }) => {
    const sources = page.locator('article table').filter({ hasText: 'What it supports' });
    await expect(sources.locator('tbody tr')).toHaveCount(3);
  });

  test('links to the pages it builds on', async ({ page }) => {
    for (const slug of [
      'hiring-qa-engineers', 'mistakes-in-ai-written-tests', 'reviewing-ai-written-tests', 'rules-for-agents-in-the-team',
      'give-feedback-with-sbi',
    ]) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeVisible();
    }
  });
});
