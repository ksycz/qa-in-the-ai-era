import { test, expect, type Page } from '@playwright/test';

const GUIDE = '/guides/agents-md-vs-hooks';

async function articleH2s(page: Page) {
  return page.locator('article h2').evaluateAll((hs) => hs.map((h) => ({ id: h.id, text: (h.textContent ?? '').trim() })));
}

test.describe('on a wide screen', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('a guide lists its sections in the side panel, in page order', async ({ page }) => {
    await page.goto(GUIDE);
    const toc = page.getByRole('navigation', { name: 'On this page' });
    await expect(toc).toBeInViewport();
    const h2s = await articleH2s(page);
    expect(h2s.length).toBeGreaterThan(3);
    expect(h2s.every((h) => h.id)).toBe(true);
    await expect(toc.getByRole('link')).toHaveText(h2s.map((h) => h.text));
    for (const [i, h] of h2s.entries()) await expect(toc.getByRole('link').nth(i)).toHaveAttribute('href', `#${h.id}`);
  });

  test('a link jumps to its section, marks it current, and the panel stays on screen', async ({ page }) => {
    await page.goto(GUIDE);
    const toc = page.getByRole('navigation', { name: 'On this page' });
    const h2s = await articleH2s(page);
    const target = h2s[3];
    await toc.getByRole('link', { name: target.text, exact: true }).click();
    await expect(page.locator(`#${target.id}`)).toBeInViewport();
    await expect(toc.getByRole('link', { name: target.text, exact: true })).toHaveAttribute('aria-current', 'true');
    await expect(toc.locator('[aria-current="true"]')).toHaveCount(1);
    await expect(toc).toBeInViewport();
  });

  test('a test type lists its fixed sections', async ({ page }) => {
    await page.goto('/test-types/unit');
    const toc = page.getByRole('navigation', { name: 'On this page' });
    await expect(toc.getByRole('link', { name: 'What it is' })).toBeVisible();
    await expect(toc.getByRole('link', { name: 'Code' })).toBeVisible();
    await toc.getByRole('link', { name: 'Tools' }).click();
    await expect(page.getByRole('heading', { level: 2, name: 'Tools' })).toBeInViewport();
  });
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('the contents sit at the top, folded, and open to the same links', async ({ page }) => {
    await page.goto(GUIDE);
    const toggle = page.getByText('On this page', { exact: true }).locator('visible=true');
    await expect(toggle).toBeInViewport();
    const toc = page.getByRole('navigation', { name: 'On this page' });
    await expect(toc.getByRole('link').first()).toBeHidden();
    await toggle.click();
    const h2s = await articleH2s(page);
    await expect(toc.getByRole('link')).toHaveText(h2s.map((h) => h.text));
    await toc.getByRole('link', { name: h2s[2].text, exact: true }).click();
    await expect(page.locator(`#${h2s[2].id}`)).toBeInViewport();
  });
});
