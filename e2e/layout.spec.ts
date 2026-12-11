import { test, expect } from '@playwright/test';

test('footer discloses AI assistance and licenses', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer).toContainText('AI-assisted, human-reviewed');
  await expect(footer).toContainText('CC BY 4.0');
  await expect(footer).toContainText('MIT');
  await expect(footer).toContainText('Content licensed CC BY 4.0, code licensed MIT. Source on GitHub.');
});

test('nav has the six sections in order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link')).toHaveText([
    'Guides', 'Test types', 'Radar', 'News', 'Roadmap', 'About',
  ]);
});

test('skip link moves focus to main content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
});
