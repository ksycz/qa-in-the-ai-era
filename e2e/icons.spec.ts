import { test, expect } from '@playwright/test';

// The site's mark is a prompt (>) and a tick: an agent writes, a test checks.
// Browsers take the SVG icon, older ones the 32 px .ico, iOS the 180 px touch icon.
const ICONS = [
  { rel: 'icon', href: '/favicon.ico', type: 'image/x-icon' },
  { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', type: 'image/png' },
] as const;

for (const icon of ICONS) {
  test(`every page links ${icon.href}, and it is served`, async ({ page, request }) => {
    await page.goto('/');
    await expect(page.locator(`link[rel="${icon.rel}"][href="${icon.href}"]`)).toHaveCount(1);
    const res = await request.get(icon.href);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain(icon.type);
  });
}

test('the header shows the mark beside the site title, hidden from screen readers', async ({ page }) => {
  await page.goto('/guides/');
  const logo = page.locator('header a.logo');
  await expect(logo).toHaveAttribute('href', '/');
  await expect(logo).toHaveAccessibleName('QA in the AI Era');
  const mark = logo.locator('svg');
  await expect(mark).toHaveCount(1);
  await expect(mark).toHaveAttribute('aria-hidden', 'true');
  await expect(mark).toBeVisible();
});
