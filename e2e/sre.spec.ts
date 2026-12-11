import { test, expect } from '@playwright/test';

test('SRE for QA has its own page with the planned areas', async ({ page }) => {
  await page.goto('/sre');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('SRE for QA');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'SRE for QA' })).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('main h2')).toHaveText([
    'Reliability targets', 'Metrics', 'Checks in production', 'Observability', 'Incidents', 'Tooling',
  ]);
  // Nothing is published yet: every topic says so instead of linking to a missing page.
  const topics = page.getByRole('listitem').filter({ has: page.locator('.topic-title') });
  await expect(topics.first()).toContainText('planned');
  await expect(page.locator('main a[href^="/sre/"]')).toHaveCount(0);
});

test('the home page SRE tile leads to the SRE for QA page', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /Confirm it in production/ })).toHaveAttribute('href', '/sre');
});
