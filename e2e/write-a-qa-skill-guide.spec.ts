import { test, expect } from '@playwright/test';

test.describe('write a QA skill guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-a-qa-skill');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Steps', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to its concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/skills-and-tools-for-qa-with-ai"]').first()).toBeVisible();
  });

  test('shows the writing-tests skill description from the lab', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Use when writing, changing or reviewing a test in this repo.');
  });

  test('says to measure the agent without the skill first', async ({ page }) => {
    await expect(page.locator('article')).toContainText(/baseline/);
  });
});
