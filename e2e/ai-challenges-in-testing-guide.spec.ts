import { test, expect } from '@playwright/test';

test.describe('AI challenges in testing overview', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/ai-challenges-in-testing');
  });

  test('follows the concept skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Why it matters', 'How it works', 'What changes with AI', 'Pitfalls', 'Remember', 'Sources',
    ]);
  });

  test('groups the challenges by what the agent does', async ({ page }) => {
    await expect(page.locator('article h3')).toHaveText([
      'The agent writes code', 'The agent writes tests', 'The agent has access', 'The output must be judged', 'Not covered yet',
    ]);
  });

  test('every internal link in the page resolves to a built page', async ({ page, request }) => {
    const hrefs = [...new Set(await page.locator('article a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!)))];
    expect(hrefs.length).toBeGreaterThanOrEqual(15);
    for (const href of hrefs) {
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });

  test('links the gate pages for removed tests and mutation testing', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/no-tests-removed"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/guides/mutation-testing"]').first()).toBeVisible();
  });

  test('the not covered list has no links', async ({ page }) => {
    const list = page.locator('article h3:text-is("Not covered yet") + p + ul');
    await expect(list).toContainText('Prompt injection');
    await expect(list.locator('a')).toHaveCount(0);
  });

  test('cites the OWASP 2026 LLM and agentic lists, not the 2025 items', async ({ page }) => {
    const sources = page.locator('article table').last();
    await expect(sources.locator('a[href="https://genai.owasp.org/top-10-for-llm-applications-2026/"]')).toHaveCount(1);
    await expect(sources.locator('a[href="https://genai.owasp.org/top-10-for-agentic-applications-2026/"]')).toHaveCount(1);
    await expect(page.locator('article a[href*="genai.owasp.org/llmrisk/"]')).toHaveCount(0);
    await expect(page.locator('article')).toContainText('(ASI09)');
    await expect(page.locator('article')).not.toContainText(':2025');
  });
});

test.describe('AI challenges in testing on a phone', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('each challenge name gets a full line, not a squeezed table column', async ({ page }) => {
    await page.goto('/guides/ai-challenges-in-testing');
    const name = page.locator('article').getByText('Too much to review', { exact: true });
    const box = await name.boundingBox();
    expect(box?.width ?? 0).toBeGreaterThan(120);
  });
});
