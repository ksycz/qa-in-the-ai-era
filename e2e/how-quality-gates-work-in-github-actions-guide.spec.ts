import { test, expect } from '@playwright/test';

test.describe('how quality gates work in GitHub Actions guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/how-quality-gates-work-in-github-actions');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Remember', 'Sources', 'See it in the lab',
    ]);
    await expect(page.locator('article .format')).toHaveText('Concept');
  });

  test('explains why one summary job is the only required check', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: 'Why one required check instead of many' })).toBeVisible();
    await expect(page.locator('article')).toContainText('A renamed required job does not pass. It waits.');
  });

  test('the results table covers every stage result', async ({ page }) => {
    const rows = page.locator('h3:has-text("How results count") + p + .table-scroll table tbody tr');
    await expect(rows).toHaveCount(5);
    await expect(rows.last()).toContainText('and blocks merging');
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(7);
    await expect(sources.first()).toHaveAttribute('href', 'https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax');
  });
});
