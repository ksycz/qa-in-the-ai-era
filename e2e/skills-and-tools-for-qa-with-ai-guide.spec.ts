import { test, expect } from '@playwright/test';

test.describe('skills and tools for QA with AI guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/skills-and-tools-for-qa-with-ai');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the how-to for writing a skill', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-a-qa-skill"]').first()).toBeVisible();
  });

  test('links Playwright MCP to its radar entry', async ({ page }) => {
    await expect(page.locator('article a[href="/radar#playwright-mcp"]').first()).toBeVisible();
  });

  test('names the three Playwright test agents', async ({ page }) => {
    await expect(page.locator('article')).toContainText(/a \*?planner\*? writes a Markdown test plan/i);
    await expect(page.locator('article')).toContainText('healer');
  });
});
