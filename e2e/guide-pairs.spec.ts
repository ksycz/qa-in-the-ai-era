import { test, expect } from '@playwright/test';

// A long topic is split in two: a concept article and a how-to that link to each other.
test('a concept page names its format and links to its how-to', async ({ page }) => {
  await page.goto('/guides/definition-of-tested');
  await expect(page.locator('article .format')).toHaveText('Concept');
  const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
  await expect(pair).toContainText('Put it into practice');
  await expect(pair.getByRole('link', { name: 'Write your Definition of tested' })).toHaveAttribute('href', '/guides/write-a-definition-of-tested');
});

test('a how-to names its format and links back to its concept page', async ({ page }) => {
  await page.goto('/guides/write-a-definition-of-tested');
  await expect(page.locator('article .format')).toHaveText('How-to');
  const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
  await expect(pair).toContainText('Why it works this way');
  await expect(pair.getByRole('link', { name: 'Definition of tested' })).toHaveAttribute('href', '/guides/definition-of-tested');
});

test('a page that is not split shows no format and no pair', async ({ page }) => {
  await page.goto('/guides/mutation-testing');
  await expect(page.locator('article .format')).toHaveCount(0);
  await expect(page.getByRole('complementary', { name: 'The other half of this topic' })).toHaveCount(0);
});

test('the guides list labels each card with its format', async ({ page }) => {
  await page.goto('/guides');
  const foundations = page.locator('section#foundations');
  await expect(foundations.getByRole('link', { name: /Write your Definition of tested/ })).toContainText('How-to');
  await expect(foundations.getByRole('link', { name: /^Concept Definition of tested/ })).toHaveAttribute('href', '/guides/definition-of-tested');
});

test('test techniques have a section of their own, after Foundations', async ({ page }) => {
  await page.goto('/guides');
  const techniques = page.locator('section#techniques');
  await expect(techniques.getByRole('heading', { level: 2 })).toHaveText('Test techniques');
  for (const slug of ['boundary-value-testing', 'write-boundary-value-tests', 'property-based-tests', 'write-property-based-tests']) {
    await expect(techniques.locator(`a[href="/guides/${slug}"]`)).toHaveCount(1);
  }
  const headings = await page.locator('main section > h2').allTextContents();
  expect(headings.indexOf('Test techniques')).toBe(headings.indexOf('Foundations') + 1);
});

test('a gate check card links to its how-to, which is not listed as a ready-made gate', async ({ page }) => {
  await page.goto('/quality-gates');
  const card = page.getByRole('list', { name: 'Gate checks' }).getByRole('listitem').filter({ hasText: 'No real payment data' });
  await expect(card.getByRole('link', { name: 'No real payment data' })).toHaveAttribute('href', '/guides/no-real-payment-data');
  await expect(card.getByRole('link', { name: 'Set up a payment data scan' })).toHaveAttribute('href', '/guides/set-up-a-payment-data-scan');
  await expect(page.getByRole('list', { name: 'Ready-made gates' }).getByRole('link', { name: /Set up/ })).toHaveCount(0);
});
