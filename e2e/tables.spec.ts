import { test, expect } from '@playwright/test';

// Pages whose tables used to squeeze columns to a few characters per line.
const PAGES = ['/guides/decision-table-testing', '/guides/write-decision-table-tests', '/guides/secrets-and-customer-data', '/guides/shift-left-and-shift-right'];

for (const [device, viewport] of [['a phone', { width: 375, height: 812 }], ['a desktop', { width: 1280, height: 900 }]] as const) {
  test.describe(`tables on ${device}`, () => {
    test.use({ viewport });
    for (const path of PAGES) {
      test(`${path} keeps every column readable without widening the page`, async ({ page }) => {
        await page.goto(path);
        await expect(page.locator('main .table-scroll table').first()).toBeAttached();
        const squeezed = await page.evaluate(() =>
          [...document.querySelectorAll('main table :is(td, th)')]
            .filter((c) => (c.textContent ?? '').trim().length >= 12 && c.getBoundingClientRect().width < 90)
            .map((c) => `${(c.textContent ?? '').trim().slice(0, 25)} @ ${Math.round(c.getBoundingClientRect().width)}px`),
        );
        expect(squeezed, 'cells narrower than 90px').toEqual([]);
        const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
        expect(scroll, `page is ${scroll}px wide in a ${client}px viewport`).toBeLessThanOrEqual(client);
      });
    }
  });
}
