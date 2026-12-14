import { test, expect } from '@playwright/test';

test('the main menu shows Test theory after Guides', async ({ page }) => {
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'Main' }).getByRole('link');
  const names = await links.allTextContents();
  const guides = names.findIndex((n) => n.trim() === 'Guides');
  expect(names[guides + 1]?.trim()).toBe('Test theory');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Test theory' })).toHaveAttribute('href', '/theory');
});

test('Test theory has its own page with five areas', async ({ page }) => {
  await page.goto('/theory');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Test theory');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Test theory' })).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('main h2')).toHaveText([
    'The test process', 'Planning and strategy', 'Test basis and requirements', 'Test design techniques', 'Defects',
  ]);
  await expect(page.locator('main .planned').first()).toHaveText('planned');
  // Published pages from other sections are linked where they live.
  await expect(page.getByRole('link', { name: 'Equivalence partitioning' })).toHaveAttribute('href', '/guides/equivalence-partitioning');
  await expect(page.getByRole('link', { name: 'Severity and priority' })).toHaveAttribute('href', '/guides/severity-and-priority');
});

test('every topic link on Test theory leads to a built guide', async ({ page, request }) => {
  await page.goto('/theory');
  const hrefs = await page.locator('main .topics a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    expect(href).toMatch(/^\/guides\//);
    expect((await request.get(href!)).status(), href!).toBe(200);
  }
});

test('the Guides index has no Test theory section', async ({ page }) => {
  await page.goto('/guides');
  await expect(page.getByRole('heading', { level: 2, name: 'Test theory' })).toHaveCount(0);
});

test('a test theory guide sits under the Test theory tab', async ({ page }) => {
  await page.goto('/guides/test-analysis');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Test theory' })).toHaveAttribute('aria-current', 'page');
});
