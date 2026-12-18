import { test, expect } from '@playwright/test';

test.describe('set up review of AI-written tests guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-review-of-ai-written-tests');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Make the questions part of every pull request', 'Decide who approves', 'Let checks do the counting',
      'Keep the practice working', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('is paired with the concept page', async ({ page }) => {
    const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
    await expect(pair.getByRole('link')).toHaveAttribute('href', '/guides/reviewing-ai-written-tests');
  });

  test('says what is from the lab, what is an illustration and what was not measured', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('The numbers in them are made up.');
    await expect(article).toContainText('we have not measured how much any of these steps improves review in a real team');
  });

  test('shows the template lines for the requirement and the test intent, from the lab', async ({ page }) => {
    const template = page.locator('.snippet', { hasText: 'Test intent:' });
    await expect(template).toContainText('Requirement:');
    await expect(template.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/\.github\/pull_request_template\.md#L7/,
    );
  });

  test('shows the code owners for tests and the rule about the author, from the lab', async ({ page }) => {
    const owners = page.locator('.snippet', { hasText: '/tests/' });
    await expect(owners).toContainText('/playwright.config.ts');
    await expect(owners.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/\.github\/CODEOWNERS#L6/,
    );
    await expect(page.locator('.snippet', { hasText: 'The person who ran the agent is the PR' })).toContainText('does not approve it');
  });

  test('has nine numbered steps', async ({ page }) => {
    for (const name of [
      '1. Ask the three questions in the pull request template', '2. Name the requirement in every test',
      '3. Make changes to tests need a code owner', '4. Keep the author and the approver apart', '5. Automate what a tool can answer',
      '6. Keep changes small enough to read', '7. Agree how to write a finding', '8. Audit a sample of merged tests every month',
      '9. Feed the findings back',
    ]) {
      await expect(page.getByRole('heading', { level: 3, name })).toBeVisible();
    }
  });

  test('labels the audit as a suggestion with made-up results', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('This step is the author');
    await expect(article).toContainText('An illustration, with made-up results:');
  });

  test('links to the pages with the checks', async ({ page }) => {
    for (const slug of [
      'reviewing-ai-written-tests', 'review-agent-written-unit-tests', 'set-up-a-removed-tests-check', 'mutation-testing',
      'set-up-a-pull-request-size-check', 'set-up-agents-md-and-hooks',
    ]) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeVisible();
    }
  });
});
