import { test, expect } from '@playwright/test';

const blob = (path: string, line: number) =>
  new RegExp(`^https://github\\.com/ksycz/quality-golden-path/blob/[0-9a-f]{40}/${path.replace(/\./g, '\\.')}#L${line}(-|$)`);

test.describe('write the team rules for agents guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-team-rules-for-agents');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Decide the four rules', 'Put each rule where something holds it', 'Keep the rules true',
      'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('is paired with the concept page', async ({ page }) => {
    const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
    await expect(pair.getByRole('link')).toHaveAttribute('href', '/guides/rules-for-agents-in-the-team');
  });

  test('says what is from the lab, what is an illustration and what is policy', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('They are made up to show the shape.');
    await expect(article).toContainText('Who approves and how to mark a change are policy.');
    await expect(article).toContainText('we have not measured what these rules change in a real team');
  });

  test('has nine numbered steps', async ({ page }) => {
    for (const name of [
      '1. List what an agent can do in your repository', '2. Sort each action: alone, asks first, never',
      '3. Name the files that need a named reviewer', '4. Decide who approves a Tier 1 change',
      '5. Decide how an agent-written change is marked', '6. Give each rule the strongest place that can hold it',
      '7. Fit the rules on one page', '8. Try to break each rule once', '9. Change the page when an agent surprises you',
    ]) {
      await expect(page.getByRole('heading', { level: 3, name })).toBeVisible();
    }
  });

  test('shows the ask rules from the lab note', async ({ page }) => {
    const note = page.locator('.snippet', { hasText: 'npm-new-package' });
    await expect(note).toContainText('guild-file');
    await expect(note.getByRole('link', { name: /View in repo/ })).toHaveAttribute('href', blob('docs/learning/claude-code-hooks.md', 29));
  });

  test('shows the code owners for the agent settings and the requirements', async ({ page }) => {
    const owners = page.locator('.snippet', { hasText: '/.claude/' });
    await expect(owners).toContainText('/requirements/');
    await expect(owners.getByRole('link', { name: /View in repo/ })).toHaveAttribute('href', blob('.github/CODEOWNERS', 15));
  });

  test('shows the approval rule and the team ruleset, and says they are one team choice', async ({ page }) => {
    await expect(page.locator('.snippet', { hasText: 'The person who ran the agent is the PR' })).toContainText('does not approve it');
    const ruleset = page.locator('.snippet', { hasText: 'required_approving_review_count' });
    await expect(ruleset).toContainText('require_last_push_approval');
    await expect(ruleset.getByRole('link', { name: /View in repo/ })).toHaveAttribute('href', blob('.github/rulesets/main.json', 11));
    await expect(page.locator('article')).toContainText('This step is policy.');
    await expect(page.locator('article')).toContainText('live ruleset is weaker than this file.');
  });

  test('shows the agent-written line of the template and says no check reads it', async ({ page }) => {
    const line = page.locator('.snippet', { hasText: 'Agent-written: yes / no, and who ran it' });
    await expect(line.getByRole('link', { name: /View in repo/ })).toHaveAttribute('href', blob('.github/pull_request_template.md', 34));
    await expect(page.locator('article')).toContainText('No check in the lab reads the line in the template.');
  });

  test('shows how to try the guard by hand', async ({ page }) => {
    const commands = page.locator('.snippet', { hasText: 'command-guard.ts' }).filter({ hasText: 'exit code' });
    await expect(commands).toContainText('git reset --hard');
    await expect(commands.getByRole('link', { name: /View in repo/ })).toHaveAttribute('href', blob('docs/learning/claude-code-hooks.md', 53));
  });

  test('labels the one-page rules as an illustration', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('An illustration. The team and the names are made up:');
    await expect(article).toContainText('Agents in the payments team');
  });

  test('links to the pages it builds on', async ({ page }) => {
    for (const slug of [
      'rules-for-agents-in-the-team', 'set-up-agents-md-and-hooks', 'agents-md-vs-hooks', 'a-guard-for-the-agent',
      'set-up-review-of-ai-written-tests',
    ]) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeVisible();
    }
  });
});
