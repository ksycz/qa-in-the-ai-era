import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

test('no analytics beacon without a token, no Google Fonts requests', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url()));
  await page.goto('/');
  await expect(page.locator('script[src*="cloudflareinsights"]')).toHaveCount(0);
  expect(requests.filter((u) => u.includes('fonts.googleapis.com') || u.includes('fonts.gstatic.com'))).toEqual([]);
});

test('pages work under the production Content-Security-Policy', async ({ page }) => {
  const headers = readFileSync('public/_headers', 'utf8');
  const csp = /Content-Security-Policy:\s*(.+)/.exec(headers)?.[1];
  expect(csp).toBeTruthy();
  const violations: string[] = [];
  page.on('console', (m) => { if (/Content Security Policy|Content-Security-Policy/i.test(m.text())) violations.push(m.text()); });
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const res = await route.fetch();
    await route.fulfill({ response: res, headers: { ...res.headers(), 'content-security-policy': csp! } });
  });
  for (const path of ['/', '/guides/mutation-testing', '/radar']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
  }
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('dialog', { name: 'Search' }).getByRole('textbox').fill('mutation');
  await expect(page.locator('.pagefind-ui__result').first()).toBeVisible();
  expect(violations).toEqual([]);
});
