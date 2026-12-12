import { test, expect } from '@playwright/test';

test.describe('release setups in practice guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/release-setups-in-practice');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Before you start', 'Choose a setup for your team', 'In the lab', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('shows the major tag moving in the Action release, at a pinned commit', async ({ page }) => {
    const step = page.locator('.snippet', { hasText: 'git push --force origin' });
    await expect(step).toContainText('Move the major tag');
    await expect(step.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/ai-provenance-action\/blob\/[0-9a-f]{40}\/\.github\/workflows\/release\.yml#L50-L56$/,
    );
  });

  test('shows the golden path requiring a pull request to be up to date with main', async ({ page }) => {
    const rule = page.locator('.snippet', { hasText: 'strict_required_status_checks_policy' });
    await expect(rule).toContainText('true');
  });

  test('keeps the moved claims and limits', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Pin what you test');
    await expect(page.locator('article')).toContainText('Not done yet: no release candidate tag has been published so far');
    await expect(page.locator('article')).toContainText('Only described, not built: canary releases');
  });

  test('compares the models and asks the questions to choose one', async ({ page }) => {
    await expect(page.locator('article table').first()).toContainText('Continuous deployment from trunk');
    await expect(page.locator('article')).toContainText('Do you support more than one version in the wild?');
  });

  test('links back to the concept page for the why', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/release-strategies"]').first()).toBeVisible();
  });
});
