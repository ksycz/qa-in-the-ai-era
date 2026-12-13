import { test, expect } from '@playwright/test';

test.describe('audits for testers guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/audits-for-testers');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources', 'See it in the lab',
    ]);
  });

  test('defines a nonconformity and warns against evidence made after the fact', async ({ page }) => {
    await expect(page.locator('article')).toContainText('non-fulfillment of a requirement');
    await expect(page.locator('article')).toContainText(/Never let an agent write .evidence. after the fact/);
  });

  test('says DORA requires, and that the team must show it conforms', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('requires financial entities to');
    await expect(article).not.toContainText('No evidence, no finding either way');
    await expect(article).toContainText('responsibility to provide objective evidence of conformity');
  });

  test('says GitHub retention now covers check results, with the current page title', async ({ page }) => {
    await expect(page.locator('article')).toContainText('since October 2026 that includes check results');
    await expect(page.locator('article').getByRole('link', {
      name: 'GitHub Docs: Configuring the retention period for checks, workflow runs, commit statuses, artifacts, and logs in your organization',
    })).toBeVisible();
  });

  test('links to the how-to', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/prepare-test-evidence-for-an-audit"]').first()).toBeVisible();
  });
});
