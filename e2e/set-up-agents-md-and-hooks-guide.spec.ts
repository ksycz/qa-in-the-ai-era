import { test, expect } from '@playwright/test';

test.describe('set up AGENTS.md and hooks guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/set-up-agents-md-and-hooks');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Steps', 'In the lab', 'In the cloud / at scale',
      'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('links back to the concept page for the why', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/agents-md-vs-hooks"]').first()).toBeVisible();
  });

  test('shows the guard hook from the golden path at a pinned commit', async ({ page }) => {
    const guard = page.locator('.snippet', { hasText: 'export function hookAnswer' });
    await expect(guard).toContainText('exitCode: 2');
    await expect(guard.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/\.claude\/hooks\/command-guard\.ts#L372-L379$/,
    );
  });

  test('highlights the lines the lab added to the healer agent', async ({ page }) => {
    const healer = page.locator('.snippet', { hasText: 'Follow docs/conventions.md and CLAUDE.md' });
    await expect(healer.locator('.ec-line.mark').first()).toContainText('Follow docs/conventions.md and CLAUDE.md');
  });

  test('says what the guard does not do yet', async ({ page }) => {
    await expect(page.locator('article')).toContainText('What it asks a person about at this commit');
    await expect(page.locator('article')).toContainText(/it doesn.t watch the Read tool/);
  });

  test('says the Edit rule protects requirements and a Write rule alone does nothing', async ({ page }) => {
    await expect(page.locator('article')).toContainText('The Edit(requirements/**) rule is what protects the folder');
    await expect(page.locator('article')).toContainText(/Claude Code doesn.t match Write\(path\) rules/);
  });

  test('every source links out', async ({ page }) => {
    const sources = page.locator('h2:has-text("Sources") ~ .table-scroll table a');
    await expect(sources).toHaveCount(10);
    await expect(sources.first()).toHaveAttribute('href', 'https://agents.md');
  });
});
