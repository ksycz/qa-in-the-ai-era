import { test, expect, type Page } from '@playwright/test';

const tabs = (page: Page) => page.getByRole('navigation', { name: 'On this page' });

// Each tab page lists its sections right under the title, so they are visible without scrolling.
const PAGES: { path: string; links: (string | RegExp)[] }[] = [
  { path: '/quality-gates', links: ['The gate', 'Gate checks', 'Ready-made gates', 'Test types'] },
  { path: '/sre', links: ['Reliability targets', 'Metrics', 'Checks in production', 'Observability', /Incidents/, /Tooling/] },
  { path: '/audits', links: ['Being audited', 'Standards', 'Regulation', 'Evidence', 'Worked example'] },
  { path: '/test-types', links: ['Functional', 'Non-functional'] },
  { path: '/radar', links: ['Adopt', 'Trial', 'Assess'] },
];

for (const { path, links } of PAGES) {
  test(`${path} shows its sections without scrolling`, async ({ page }) => {
    await page.goto(path);
    const nav = tabs(page);
    await expect(nav).toBeInViewport();
    const names = nav.getByRole('link');
    await expect(names).toHaveText(links);
  });
}

test('a section link jumps to the section and marks it current', async ({ page }) => {
  await page.goto('/sre');
  await tabs(page).getByRole('link', { name: 'Observability' }).click();
  await expect(page.getByRole('heading', { level: 2, name: 'Observability' })).toBeInViewport();
  await expect(tabs(page).getByRole('link', { name: 'Observability' })).toHaveAttribute('aria-current', 'true');
  await expect(tabs(page).locator('[aria-current="true"]')).toHaveCount(1);
});

test('the section links stay on screen while scrolling', async ({ page }) => {
  await page.goto('/sre');
  await page.mouse.wheel(0, 3000);
  await expect(tabs(page)).toBeInViewport();
  // The heading of the section you jumped to is not hidden under the bar.
  await tabs(page).getByRole('link', { name: 'Metrics' }).click();
  await expect(tabs(page).getByRole('link', { name: 'Metrics' })).toHaveAttribute('aria-current', 'true');
  // Wait for the smooth scroll to end, then the heading sits below the bar.
  await expect.poll(async () => {
    const bar = (await tabs(page).boundingBox())!;
    const heading = (await page.getByRole('heading', { level: 2, name: 'Metrics' }).boundingBox())!;
    return heading.y - (bar.y + bar.height);
  }).toBeGreaterThanOrEqual(0);
});

test('radar section links jump to the first tool of each ring', async ({ page }) => {
  await page.goto('/radar');
  const first = tabs(page).getByRole('link').first();
  const target = await first.getAttribute('href');
  expect(target).toMatch(/^#/);
  await first.click();
  await expect(page.locator(target!)).toBeInViewport();
});

test('a page with one section shows no section links', async ({ page }) => {
  await page.goto('/roadmap');
  await expect(tabs(page)).toHaveCount(0);
});
