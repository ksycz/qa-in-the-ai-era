import { test, expect } from '@playwright/test';

test.describe('measure quality without vanity metrics guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/measure-quality-without-vanity-metrics');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Decide what to measure', 'Collect the four numbers', 'Read and report them',
      'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('is paired with the quality metrics concept page', async ({ page }) => {
    const pair = page.getByRole('complementary', { name: 'The other half of this topic' });
    await expect(pair.getByRole('link')).toHaveAttribute('href', '/guides/quality-metrics');
  });

  test('explains how to spot a vanity metric', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('Can the number go up while users are worse off?');
    await expect(article).toContainText('If the answers are yes, yes and no, it is a vanity metric.');
  });

  test('says what is from the lab and which numbers are made up', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('The weekly numbers it reads are synthetic');
    await expect(article).toContainText('Every other number is made up.');
  });

  test('works out the lab change fail rate from its synthetic weeks', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('15 failed releases out of 199, or 7.5%');
    await expect(article).toContainText('18 out of 182, or 9.9%');
  });

  test('shows the lab code that divides escaped defects by releases', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('escapedPer100Releases');
    await expect(article).toContainText('2 escaped defects in 199 releases, or 1.0 per 100 releases');
  });

  test('writes the events, not a percentage, when there are few deployments', async ({ page }) => {
    await expect(page.locator('article')).toContainText('That is 2 failed out of 5, or 40%. With five deployments, write');
  });

  test('keeps test counts and coverage as diagnostics', async ({ page }) => {
    const table = page.locator('article table').filter({ hasText: 'Why it misleads' });
    for (const row of ['Test count', 'Code coverage', 'Pass rate']) await expect(table).toContainText(row);
  });

  test('keeps the DORA metrics apart from DORA, the EU regulation', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/dora-for-testers"]')).toHaveText('DORA, the EU regulation');
  });
});
