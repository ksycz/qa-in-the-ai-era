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

  test('shows the lab description in the third person, as the page advises', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Writes and reviews tests that encode the requirement');
  });

  test("shows the lab's evaluation results with and without the skill", async ({ page }) => {
    const row = page.locator('article tr', { hasText: "A customer's report in plain words" });
    await expect(row).toContainText('5 of 6');
    await expect(row).toContainText('2 of 5');
  });
});
