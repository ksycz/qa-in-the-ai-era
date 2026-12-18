import { test, expect } from '@playwright/test';

// Any pinned commit: the pin moves with data/labs.yaml, the link must name one commit, never a branch.
const PINNED = /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\//;

const RULES = [
  'requirements-protected', 'git-reset-hard', 'git-force-push', 'git-push-main', 'git-clean', 'git-discard-changes',
  'git-branch-force-delete', 'git-stash-drop', 'rm-recursive', 'docker-volumes', 'sql-destructive', 'gh-merge',
  'pr-9-frozen', 'pipe-to-shell',
];

test.describe('A guard for the agent guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/a-guard-for-the-agent');
  });

  test('has the sections in order', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('says the opening scene is an illustration', async ({ page }) => {
    await expect(page.locator('article')).toContainText('This scene is an illustration, not a recorded incident.');
  });

  test('lists the 14 rules that block, each with a reason and a safe twin', async ({ page }) => {
    const rows = page.locator('article table').filter({ hasText: 'Safe twin that stays allowed' }).locator('tbody tr');
    await expect(rows).toHaveCount(RULES.length);
    await expect(rows.locator('td:first-child code')).toHaveText(RULES);
    for (const row of await rows.all()) {
      await expect(row.locator('td:nth-child(3)')).toHaveText(/\w{3}/);
      await expect(row.locator('td:nth-child(4) code').first()).toBeVisible();
    }
  });

  test('shows the lab code at a pinned commit', async ({ page }) => {
    const links = page.locator('article .snippet a.view');
    await expect(links).toHaveCount(14);
    for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) {
      expect(href).toMatch(PINNED);
    }
    await expect(page.locator('article')).toContainText("['rm -rf /tmp/qgp-scratch-1 src', 'rm-recursive']");
  });

  test('lists the three rules that ask a person first', async ({ page }) => {
    const rows = page.locator('article table').filter({ hasText: 'Asks before' }).locator('tbody tr');
    await expect(rows.locator('td:first-child code')).toHaveText(['guild-file', 'publish', 'npm-new-package']);
  });

  test('gives the four recorded mutation scores and where each is recorded', async ({ page }) => {
    const rows = page.locator('article table').filter({ hasText: 'Where it is recorded' }).locator('tbody tr');
    await expect(rows).toHaveCount(4);
    await expect(rows.nth(3)).toContainText('84.86%');
    await expect(rows.nth(3)).toContainText('pull request 83');
    await expect(rows.nth(0)).toContainText('62%');
    await expect(rows.nth(1)).toContainText('82.9%');
    await expect(rows.nth(2)).toContainText('84.26%');
    await expect(rows.nth(2)).toContainText('pull request 43');
  });

  test('says which bypasses were run against the guard and got through', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('all three were allowed, while plain rm -rf src was blocked');
    await expect(article).toContainText('The lab has no test row for these forms.');
    await expect(article).toContainText(/isn.t a security boundary around the program/);
  });

  test('links to the pages it builds on', async ({ page }) => {
    for (const slug of ['agents-md-vs-hooks', 'set-up-agents-md-and-hooks', 'mutation-testing', 'boundary-value-testing']) {
      await expect(page.locator(`article a[href="/guides/${slug}"]`).first()).toBeVisible();
    }
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(5);
    await expect(sources.first()).toHaveAttribute('href', 'https://code.claude.com/docs/en/hooks');
  });
});
