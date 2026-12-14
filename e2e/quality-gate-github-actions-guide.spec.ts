import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

// The golden path pin from data/labs.yaml: the prose must name the commit the snippets are read from.
const labs = readFileSync(new URL('../data/labs.yaml', import.meta.url), 'utf8');
const pin = labs.match(/- id: quality-golden-path\n(?: {2}.*\n)*? {2}commit: ([0-9a-f]{40})/)?.[1] ?? '';

test.describe('quality gate in GitHub Actions guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/quality-gate-github-actions');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Step by step', 'Common traps', 'Checklist', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('is a how-to and points to its concept page for the why', async ({ page }) => {
    await expect(page.locator('article .format')).toHaveText('How-to');
    await expect(page.locator('h2:has-text("Before you start") + p a'))
      .toHaveAttribute('href', '/guides/how-quality-gates-work-in-github-actions');
  });

  test('the steps are a numbered sequence from 1 to 8', async ({ page }) => {
    const headings = await page.locator('article h3').allTextContents();
    const numbers = headings.map((h) => h.trim().match(/^(\d+)\./)?.[1]).filter(Boolean).map(Number);
    expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  test('shows the summary job from the golden path at a pinned commit', async ({ page }) => {
    const gate = page.locator('.snippet', { hasText: 'name: "gate · can this PR merge?"' });
    await expect(gate).toContainText('if: always()');
    await expect(gate.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/\.github\/workflows\/quality\.yml#L338-L345$/,
    );
  });

  test('names the pinned commit and quotes the gate job lines at that pin', async ({ page }) => {
    expect(pin).toMatch(/^[0-9a-f]{40}$/);
    await expect(page.locator('article')).toContainText(`pinned at commit ${pin.slice(0, 7)}`);
    await expect(page.locator('article')).toContainText(`at the pinned commit ${pin.slice(0, 7)}`);
    await expect(page.locator('article')).toContainText('(lines 351-364)');
    await expect(page.locator('article')).toContainText('(lines 339-340)');
  });

  test('keeps mutation evidence pass or fail, apart from failure reports', async ({ page }) => {
    const evidence = page.locator('.snippet', { hasText: 'mutation-evidence-' });
    await expect(evidence).toContainText('retention-days: 90');
    await expect(evidence.getByRole('link', { name: /View in repo/ })).toHaveAttribute('href', /quality\.yml#L256-L266$/);
  });

  test('the traps table lists every trap', async ({ page }) => {
    const rows = page.locator('h2:has-text("Common traps") + .table-scroll table tbody tr');
    await expect(rows).toHaveCount(14);
    await expect(rows.first()).toContainText('paths-ignore');
    await expect(page.locator('h2:has-text("Common traps") + .table-scroll table tr', { hasText: 'Script injection' }))
      .toContainText('${{ github.event.pull_request.title }}');
  });

  test('says what the lab has not built', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Not built in the lab');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(16);
    await expect(sources.first()).toHaveAttribute('href', 'https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax');
  });

  test('shows the whole CODEOWNERS file at the pin, Renovate config included', async ({ page }) => {
    const owners = page.locator('.snippet', { hasText: '/renovate.json' });
    await expect(owners.getByRole('link', { name: /View in repo/ })).toHaveAttribute('href', new RegExp(`/blob/${pin}/\\.github/CODEOWNERS#L1-L24$`));
    await expect(page.locator('article')).toContainText('and renovate.json, which decides which dependency and action updates open as PRs');
  });

  test('every lab job has a timeout, and the waiver approver must be a code owner', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('every job in quality.yml sets timeout-minutes, from 2 minutes for gate to 15 for Evidence');
    await expect(article).not.toContainText('Partly built in the lab');
    await expect(article).toContainText('(lines 164-171)');
    await expect(article).toContainText(/must be a code owner, listed in the base branch.s CODEOWNERS, and must have approved the PR/);
  });
});
