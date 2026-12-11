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
    const box = await page.getByRole('navigation', { name: 'Section' }).boundingBox();
    expect(box === null || box.y + box.height <= 0).toBe(true);
  });
});
