import { test, expect } from '@playwright/test';

test.describe('tests from requirements guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/tests-from-requirements');
  });

  test('follows the guide skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Why it matters', 'How it works', 'What changes with AI', 'A requirement template and a review checklist you can copy', 'Code', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('shows the requirement from the golden path at a pinned commit', async ({ page }) => {
    const requirement = page.locator('.snippet', { hasText: 'Reaching the limit exactly is allowed' });
    await expect(requirement).toContainText('REQ-TL-1');
    await expect(requirement.getByRole('link', { name: /View in repo/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/requirements\/daily-transfer-limit\.md#L10-L37$/,
    );
  });

  test('the rewritten requirement says the invalid amount is checked first', async ({ page }) => {
    const row = page.locator('table tr', { hasText: 'REQ-TL-3' }).first();
    await expect(row).toContainText('INVALID_AMOUNT');
    await expect(row).toContainText('checked first');
  });

  test('the expected value needs a human, not a script', async ({ page }) => {
    const row = page.locator('table tr', { hasText: 'Expected values come from the requirement' });
    await expect(row).toContainText('This one needs a human.');
  });
});
