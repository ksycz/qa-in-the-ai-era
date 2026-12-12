import { test, expect } from '@playwright/test';

test('guide template renders breadcrumb, TL;DR, lab link and review line', async ({ page }) => {
  await page.goto('/guides/fixture-guide');
  await expect(page.getByText(/guides \/ quality-gates/)).toBeVisible();
  await expect(page.getByRole('complementary', { name: 'TL;DR' })).toContainText('Fixtures prove the template');
  await expect(page.getByRole('link', { name: /Demo PR 9/ })).toHaveAttribute('href', 'https://github.com/ksycz/quality-golden-path/pull/9');
  await expect(page.getByText('reviewed 11 Dec 2026')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Section' }).getByRole('link', { name: 'Fixture guide' })).toHaveAttribute('aria-current', 'page');
});

test('test-type template has the sections in fixed order', async ({ page }) => {
  await page.goto('/test-types/fixture-type');
  await expect(page.locator('main h2')).toHaveText([
    'What it is', 'The question it answers', 'What changes with AI', 'When yes / when no', 'Code', 'Tools',
  ]);
});

test('test-type "What changes with AI" is a list of points', async ({ page }) => {
  await page.goto('/test-types/fixture-type');
  await expect(page.getByRole('list', { name: 'What changes with AI' }).getByRole('listitem')).toHaveText([
    'Agents can write fixtures too.',
    'Check them against the requirement.',
  ]);
});

test('guides index groups by section and test-types index by layer', async ({ page }) => {
  await page.goto('/guides');
  // Quality gate pages have their own tab; the guides index points there.
  await expect(page.locator('main h2', { hasText: 'Quality gates' })).toHaveCount(0);
  await expect(page.getByRole('main').getByRole('link', { name: 'Quality gates', exact: true })).toHaveAttribute('href', '/quality-gates');
  await page.goto('/test-types');
  await expect(page.getByRole('heading', { name: 'Unit' })).toBeVisible();
  await expect(page.getByText('Does the template render every section?')).toBeVisible();
});

test('TL;DR label is separated from its text', async ({ page }) => {
  await page.goto('/guides/fixture-guide');
  await expect(page.getByRole('complementary', { name: 'TL;DR' })).toHaveText(/^TL;DR /);
});
