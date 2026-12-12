import { test, expect } from '@playwright/test';

test.describe('tests from requirements guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/tests-from-requirements');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('links to the how-to for the review checklist', async ({ page }) => {
    await expect(page.locator('article').getByRole('link', { name: 'the review checklist' }).first()).toHaveAttribute(
      'href', '/guides/write-testable-requirements#2-review-each-rule-with-the-checklist',
    );
  });

  test('keeps the five rules for the agent', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Never change the requirement to fit the code.');
  });

  test('shows no writer notes', async ({ page }) => {
    await expect(page.locator('article')).not.toContainText('Suggested labs');
  });
});
