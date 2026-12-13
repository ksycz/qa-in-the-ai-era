import { test, expect } from '@playwright/test';

test('the main menu shows Audits after SRE for QA', async ({ page }) => {
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'Main' }).getByRole('link');
  const names = await links.allTextContents();
  const sre = names.findIndex((n) => n.trim() === 'SRE for QA');
  expect(names[sre + 1]?.trim()).toBe('Audits');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Audits' })).toHaveAttribute('href', '/audits');
});

test('Audits has its own page with the planned areas', async ({ page }) => {
  await page.goto('/audits');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Audits');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Audits' })).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('main h2')).toHaveText([
    'Being audited', 'Standards', 'Regulation', 'Evidence', 'Worked example',
  ]);
  await expect(page.locator('main .planned').first()).toHaveText('planned');
  await expect(page.locator('main')).toContainText('ISO/IEC 27001');
  await expect(page.locator('main')).toContainText('ISO 9001');
  await expect(page.locator('main')).toContainText('ISO/IEC 42001');
  await expect(page.locator('main')).toContainText('DORA');
  await expect(page.locator('main')).toContainText('Fintech audits for QA');
  await expect(page.locator('main')).toContainText('ai-provenance-action');
});

test('every topic link on Audits leads to a built guide', async ({ page, request }) => {
  await page.goto('/audits');
  const hrefs = await page.locator('main .topics a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  for (const href of hrefs) {
    expect(href).toMatch(/^\/guides\//);
    expect((await request.get(href!)).status(), href!).toBe(200);
  }
});

test('the Guides index has no Audits section', async ({ page }) => {
  await page.goto('/guides');
  await expect(page.locator('#audits')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 2, name: 'Audits' })).toHaveCount(0);
});

test('an audit guide sits under the Audits tab', async ({ page }) => {
  await page.goto('/guides/audit-fixture');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Audits' })).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.crumb')).toContainText('audits');
  await expect(page.getByRole('navigation', { name: 'Section' }).first().getByRole('link', { name: 'Audit fixture' })).toHaveAttribute('aria-current', 'page');
});
