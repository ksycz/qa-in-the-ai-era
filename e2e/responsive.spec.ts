import { test, expect } from '@playwright/test';
import { A11Y_PAGES } from './pages';

test.describe('on a phone', () => {
  test.use({ viewport: { width: 375, height: 812 } });
  for (const path of A11Y_PAGES) {
    test(`${path} has no sideways scroll`, async ({ page }) => {
      await page.goto(path);
      const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
      expect(scroll, `page is ${scroll}px wide in a ${client}px viewport`).toBeLessThanOrEqual(client);
    });
  }
});

test.describe('section navigation on a phone', () => {
  test.use({ viewport: { width: 375, height: 812 } });
  test('scrolls away with the page instead of covering the text', async ({ page }) => {
    await page.goto('/guides/mutation-testing');
    await page.mouse.wheel(0, 2000);
    const box = await page.locator('.section-fold').boundingBox();
    expect(box === null || box.y + box.height <= 0).toBe(true);
  });

  // However many guides a section has, its list is one folded line, so the title and contents stay on the first screen.
  test('is folded to one line and opens to the section list', async ({ page }) => {
    await page.goto('/guides/agents-md-vs-hooks');
    const toggle = page.locator('.section-fold summary');
    await expect(toggle).toBeVisible();
    await expect(toggle).toContainText('AI-assisted testing');
    const box = await toggle.boundingBox();
    expect(box!.height).toBeLessThan(60);
    const nav = page.getByRole('navigation', { name: 'Section' });
    await expect(nav).toBeHidden();
    await toggle.click();
    await expect(nav.getByRole('link', { name: 'AGENTS.md vs hooks' })).toHaveAttribute('aria-current', 'page');
    await expect(nav.getByRole('link').nth(1)).toBeVisible();
  });
});

test.describe('section navigation on a wide screen', () => {
  test.use({ viewport: { width: 1280, height: 900 } });
  test('is an open list with no toggle', async ({ page }) => {
    await page.goto('/guides/agents-md-vs-hooks');
    await expect(page.locator('.section-fold summary')).toBeHidden();
    await expect(page.getByRole('navigation', { name: 'Section' }).getByRole('link', { name: 'AGENTS.md vs hooks' })).toBeVisible();
  });
});
