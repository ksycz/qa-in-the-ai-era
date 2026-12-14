import { test, expect } from '@playwright/test';

test.describe('statement and branch coverage guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/statement-and-branch-coverage');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('links to the how-to for measuring coverage', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/measure-statement-and-branch-coverage"]').first()).toBeVisible();
  });

  test('says branch coverage includes statement coverage, not the other way round', async ({ page }) => {
    await expect(page.locator('article')).toContainText('100% branch coverage includes 100% statement coverage. Not the other way round.');
  });

  test('notes that decision coverage is a separate ISTQB measure', async ({ page }) => {
    await expect(page.locator('article')).toContainText('decision coverage is 0 of 0, which is undefined');
  });

  test('presents coverage as a way to find untested code, not a gate', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Use it to find untested code, not as a gate.');
  });
});
