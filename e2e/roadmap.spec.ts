import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

// The first item under each heading in ROADMAP.md, so reordering the file never breaks this test.
const md = readFileSync(new URL('../ROADMAP.md', import.meta.url), 'utf8');
const firstItem = (heading: string) => new RegExp(`## ${heading}\\n- (.+)`).exec(md)![1].split(':')[0];

test('roadmap shows the four sections from ROADMAP.md', async ({ page }) => {
  await page.goto('/roadmap');
  await expect(page.locator('main h2')).toHaveText(['Done', 'Next', 'Later', 'Left out on purpose']);
  await expect(page.locator('.col').nth(0)).toContainText(firstItem('Done'));
  await expect(page.locator('.col').nth(1)).toContainText(firstItem('Next'));
});
