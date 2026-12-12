import { test, expect } from '@playwright/test';

// Any pinned commit: the pin moves with data/labs.yaml, the link must name one commit, never a branch.
const PINNED = /^https:\/\/github\.com\/ksycz\/quality-golden-path\/blob\/[0-9a-f]{40}\/\.github\/workflows\/quality\.yml$/;

test('a test type shows its kind, its pyramid tier and its stage in the quality gate', async ({ page }) => {
  await page.goto('/test-types/fixture-type');
  await expect(page.getByText('test-types / functional / unit')).toBeVisible();
  const where = page.getByRole('figure', { name: 'Where it runs' });
  await expect(where.locator('[aria-current="true"]')).toHaveText(['Unit']);
  await expect(where.locator('[aria-current="step"]')).toContainText('Stage 1 · Fast');
  await expect(where.getByRole('link', { name: /quality\.yml/ })).toHaveAttribute('href', PINNED);
});

test('a non-functional type sits across layers and says when it is not in the gate', async ({ page }) => {
  await page.goto('/test-types/fixture-perf');
  await expect(page.getByText('test-types / non-functional / system')).toBeVisible();
  const where = page.getByRole('figure', { name: 'Where it runs' });
  await expect(where.locator('[aria-current="true"]')).toHaveCount(0);
  await expect(where).toContainText('across layers');
  await expect(where).toContainText('Not in the golden path gate yet');
  await expect(where.locator('[aria-current="step"]')).toHaveCount(0);
});

test('the catalog splits functional from non-functional and maps types onto the gate', async ({ page }) => {
  await page.goto('/test-types');
  await expect(page.locator('main h2')).toHaveText(['Functional', 'Non-functional']);
  await expect(page.getByRole('link', { name: 'Quality gates' }).last()).toHaveAttribute('href', '/quality-gates');
  await expect(page.getByRole('heading', { name: 'Unit', level: 3 })).toBeVisible();
});

test('a type that runs in several stages marks each of them', async ({ page }) => {
  await page.goto('/test-types/fixture-regression');
  await expect(page.getByText('test-types / functional / across')).toBeVisible();
  const where = page.getByRole('figure', { name: 'Where it runs' });
  await expect(where.locator('[aria-current="true"]')).toHaveText(['System', 'Service', 'Unit']);
  await expect(where.locator('[aria-current="step"]')).toHaveText([/Stage 1 · Fast/, /Stage 3 · End to end/]);
  await expect(where).toContainText('reruns the tests on every layer');
  await expect(page.getByRole('navigation', { name: 'Section' })).not.toContainText('layers layer');
});

test('a type the lab does not run yet names the stage it fits in', async ({ page }) => {
  await page.goto('/test-types/fixture-fit');
  const where = page.getByRole('figure', { name: 'Where it runs' });
  await expect(where).toContainText('Not in the golden path gate yet. It fits at the level of Stage 2 · Smoke.');
  await expect(where.locator('[aria-current="step"]')).toHaveCount(0);
});
