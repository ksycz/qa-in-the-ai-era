import { test, expect } from '@playwright/test';

// Cloudflare serves each page at its trailing-slash URL and redirects the other form there,
// so the canonical URL is the absolute trailing-slash address on the site's own domain.
for (const [path, expected] of [
  ['/', '/'],
  ['/roadmap', '/roadmap/'],
  ['/guides/new-packages', '/guides/new-packages/'],
] as const) {
  test(`${path} names its canonical URL`, async ({ page }) => {
    await page.goto(path);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    const href = await canonical.getAttribute('href');
    expect(href).toMatch(/^https:\/\/[^/]+\//);
    expect(new URL(href!).pathname).toBe(expected);
  });
}

test('the 404 page has no canonical URL', async ({ page }) => {
  await page.goto('/this-page-does-not-exist');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});
