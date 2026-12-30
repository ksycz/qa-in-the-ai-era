import { test, expect } from '@playwright/test';

test('SRE for QA has its own page with the planned areas', async ({ page }) => {
  await page.goto('/sre');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('SRE for QA');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'SRE for QA' })).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('main h2')).toHaveText([
    'Reliability targets', 'Metrics', 'Checks in production', 'Observability', 'Incidents', 'Tooling',
  ]);
  // A published topic links to its guide; the others say they're planned instead of linking to a missing page.
  const topics = page.getByRole('listitem').filter({ has: page.locator('.topic-title') });
  await expect(topics.first().getByRole('link', { name: 'SLIs, SLOs and error budgets' })).toHaveAttribute('href', '/guides/slis-slos-and-error-budgets');
  await expect(topics.first()).not.toContainText('planned');
  await expect(topics.nth(1)).toContainText('planned');
  await expect(page.locator('main a[href="/guides/resilience-testing-and-chaos-engineering"]')).toBeVisible();
  await expect(page.locator('main a[href^="/sre/"]')).toHaveCount(0);
});

test('the home page SRE tile leads to the SRE for QA page', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /Confirm it in production/ })).toHaveAttribute('href', '/sre');
});
