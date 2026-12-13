import { test, expect } from '@playwright/test';

test.describe('prepare test evidence for an audit guide', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/prepare-test-evidence-for-an-audit');
  });

  test('follows the how-to skeleton', async ({ page }) => {
    await expect(page.locator('article h2')).toHaveText([
      'Before you start', 'Prepare the evidence', 'Check it works, and its limits', 'Pitfalls', 'Sources', 'See it in the lab',
    ]);
  });

  test('states GitHub retention and traces REQ-TL-1', async ({ page }) => {
    await expect(page.locator('article')).toContainText('90 days by default');
    await expect(page.locator('article')).toContainText('REQ-TL-1');
  });

  test('says retention covers checks, and a new period applies only to new records', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText('the same retention also covers checks, workflow runs and commit statuses');
    await expect(article).toContainText(/.only applies to new. records/);
    await expect(article).toContainText('report-retention-days');
    await expect(article.getByRole('link', {
      name: 'GitHub Docs: Configuring the retention period for checks, workflow runs, commit statuses, artifacts, and logs in your organization',
    })).toBeVisible();
  });

  test('quotes the lab lines at the pinned commit', async ({ page }) => {
    const ranges = [
      /\.github\/workflows\/quality\.yml#L231-L235$/, // evidence job
      /\.github\/workflows\/quality\.yml#L256-L266$/, // mutation evidence artifact, 90 days
      /\.github\/workflows\/quality\.yml#L338-L343$/, // gate job
      /\.github\/rulesets\/main\.json#L14-L16$/, // team ruleset: approval and code owner review
      /\.github\/pull_request_template\.md#L30-L31$/, // Test removed and Suppression added lines
      /scripts\/test-guard\.mjs#L322-L328$/, // the named login must have approved
    ];
    const hrefs = await page.locator('article a', { hasText: 'View in repo' }).evaluateAll(
      (links) => links.map((a) => a.getAttribute('href') ?? ''),
    );
    for (const range of ranges) expect(hrefs.some((h) => range.test(h)), String(range)).toBe(true);
  });

  test('ties the waiver line to an approving review in CI', async ({ page }) => {
    await expect(page.locator('article')).toContainText('asks GitHub whether that login has an approving review');
    await expect(page.locator('article')).toContainText('this link of the trace is missing');
  });

  test('links to the concept page', async ({ page }) => {
    await expect(page.locator('article a[href="/guides/audits-for-testers"]').first()).toBeVisible();
  });
  test('the named login must be a code owner from the base branch', async ({ page }) => {
    const article = page.locator('article');
    await expect(article).toContainText(/The named login must be a code owner: a user listed in \.github\/CODEOWNERS, read from the base branch/);
    await expect(article).not.toContainText('an approving review from any login');
  });
});
