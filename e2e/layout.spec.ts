import { test, expect } from '@playwright/test';

test('footer discloses AI assistance and licenses', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer).toContainText('AI-assisted, human-reviewed');
  await expect(footer).toContainText('CC BY 4.0');
  await expect(footer).toContainText('MIT');
  await expect(footer).toContainText('Content licensed CC BY 4.0, code licensed MIT. Source on GitHub.');
});

test('nav has six sections, news first', async ({ page }) => {
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'Main' }).getByRole('link');
  await expect(links).toHaveText([
    /^News\s*AI \+ QA$/, 'Quality gates', 'Guides', 'Test theory', 'SRE for QA', 'Audits', 'Tools radar',
  ]);
  await expect(links.first()).toHaveAccessibleName('News on AI and QA');
});

test('roadmap and about are linked from the footer', async ({ page }) => {
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'Site' }).getByRole('link');
  await expect(links).toHaveText(['Roadmap', 'About']);
  await expect(links.first()).toHaveAttribute('href', '/roadmap');
  await page.goto('/roadmap');
  await expect(page.getByRole('navigation', { name: 'Site' }).getByRole('link', { name: 'Roadmap' })).toHaveAttribute('aria-current', 'page');
});

test('skip link moves focus to main content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
});
