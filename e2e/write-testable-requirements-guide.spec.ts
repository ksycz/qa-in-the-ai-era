import { test, expect } from '@playwright/test';

test.describe('write testable requirements guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/write-testable-requirements');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toContainText([
      'Before you start', 'Write and review the requirement', 'In the lab', 'Check it works, and its limits', 'Pitfalls', 'Sources',
    ]);
  });

  test('links to the concept page for the why', async ({ page }) => {
    await expect(page.locator('article').getByRole('link', { name: 'Tests from requirements, not from the code' }).first()).toHaveAttribute(
      'href', '/guides/tests-from-requirements',
    );
  });

  test('the template headings stay inside the code block', async ({ page }) => {
    await expect(page.locator('article pre', { hasText: '## Open questions' })).toHaveCount(1);
    await expect(page.locator('article h2', { hasText: 'Open questions' })).toHaveCount(0);
  });

  test('shows the requirement from the golden path at a pinned commit', async ({ page }) => {
    const requirement = page.locator('.snippet', { hasText: 'Inputs from our own system' });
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
