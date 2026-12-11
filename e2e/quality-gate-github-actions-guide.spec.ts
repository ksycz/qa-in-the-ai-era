import { test, expect } from '@playwright/test';

test.describe('quality gate in GitHub Actions guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/quality-gate-github-actions');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Step by step', 'Common traps', 'Checklist', 'Remember', 'Sources',
    ]);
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
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/\.github\/workflows\/quality\.yml#L224-L231$/,
    );
  });

  test('the traps table lists every trap', async ({ page }) => {
    const rows = page.locator('h2:has-text("Common traps") + table tbody tr');
    await expect(rows).toHaveCount(14);
    await expect(rows.first()).toContainText('paths-ignore');
    await expect(page.locator('h2:has-text("Common traps") + table tr', { hasText: 'Script injection' }))
      .toContainText('${{ github.event.pull_request.title }}');
  });

  test('says what the lab has not built', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Not built in the lab');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ table a');
    await expect(sources).toHaveCount(17);
    await expect(sources.first()).toHaveAttribute('href', 'https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax');
  });
});
