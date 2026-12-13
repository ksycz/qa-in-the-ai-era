import { test, expect } from '@playwright/test';

test.describe('prepare for DORA resilience testing guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/prepare-for-dora-resilience-testing');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Map your tests to DORA', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('maps tests to Article 25 and names the lab gaps', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('Article 25(1)');
    await expect(article).toContainText('no performance or load tests, no scenario-based tests, no TLPT and no disaster recovery tests');
  });

  test('shows the whole gate job from the golden path', async ({ page }) => {
    const gate = page.locator('.snippet', { hasText: 'name: "gate · can this PR merge?"' });
    await expect(gate).toContainText('gate:');
    await expect(gate.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/\.github\/workflows\/quality\.yml#L338-L345$/,
    );
  });

  test('says the live demo has no required code-owner review', async ({ page }) => {
    await expect(page.locator('article')).toContainText('no required approval and no required code-owner review');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/dora-for-testers"]').first()).toBeVisible();
  });
});
