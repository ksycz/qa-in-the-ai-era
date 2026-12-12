import { test, expect } from '@playwright/test';

test.describe('definition of tested guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/definition-of-tested');
  });

  test('follows the guide skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'A definition you can copy', 'Code',
      'Quality does not end with the release', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('shows the lab\'s Definition of Tested at a pinned commit', async ({ page }) => {
    const definition = page.locator('.snippet', { hasText: 'Mutation score on changed code is at least 80%' });
    await expect(definition).toContainText('Not tested, and why');
    await expect(definition.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/AGENTS\.md#L22-L31$/,
    );
  });

  test('a code owner\'s review approves a removed test, the line only records why', async ({ page }) => {
    const row = page.locator('table tr', { hasText: '6. Nothing removed or weakened' });
    await expect(row).toContainText('code owner');
    await expect(page.locator('article')).toContainText('On its own it approves nothing');
  });

  test('every PR says what was not tested', async ({ page }) => {
    const row = page.locator('table tr', { hasText: /9\. What was and wasn.t tested/ });
    await expect(row).toContainText('Not tested, and why');
  });
});
