import { test, expect } from '@playwright/test';

test.describe('release strategies guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/release-strategies');
  });

  test('follows the guide skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'Code', 'Choosing one', 'Pitfalls',
      'Quality does not end with the release', 'Remember', 'Sources',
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

  test('keeps the rule to test the exact commit you release', async ({ page }) => {
    await expect(page.locator('article')).toContainText('Test the exact commit you release');
    await expect(page.locator('article')).toContainText('A version number is a claim');
  });
});
