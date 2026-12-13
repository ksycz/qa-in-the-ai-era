import { test, expect } from '@playwright/test';

test.describe('state transition testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/state-transition-testing');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('explains the three coverage levels and invalid transitions', async ({ page }) => {
    await expect(page.locator('article h3', { hasText: 'Coverage: three levels' })).toBeVisible();
    await expect(page.locator('article')).toContainText('(also called 0-switch)');
    await expect(page.locator('article')).toContainText('one invalid transition per test case');
    await expect(page.locator('article')).toContainText('decided / 400, nothing sent, the first answer kept');
  });

  test('links to the how-to and to tests from requirements', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/write-state-transition-tests"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/tests-from-requirements"]').first()).toBeVisible();
  });
});
