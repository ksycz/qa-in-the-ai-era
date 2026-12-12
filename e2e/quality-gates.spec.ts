import { test, expect } from '@playwright/test';

test('the quality gates tab shows the gate, its check pages and the test types', async ({ page }) => {
  await page.goto('/quality-gates');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Quality gates');
  await expect(page.locator('main h2')).toHaveText(['The gate in the golden path', 'Gate checks', 'Ready-made gates', 'Test types']);

  const stages = page.getByRole('list', { name: 'Quality gate stages' }).locator(':scope > li');
  await expect(stages).toHaveCount(7);
  // What a stage checks, and the test types that run there, are lists, not one comma-separated line.
  await expect(stages.filter({ hasText: 'Stage 1 · Fast' }).getByRole('list', { name: 'Checks' }).getByRole('listitem')).toHaveText(['lint', 'types', 'tests', 'risks']);
  await expect(stages.filter({ hasText: 'Stage 0 · PR checks' }).getByRole('list', { name: 'Checks' }).getByRole('listitem').first()).toHaveText('PR title and description');
  await expect(stages.filter({ hasText: 'Stage 1 · Fast' }).getByRole('list', { name: 'Runs in this stage' }).getByRole('link', { name: 'Fixture type' })).toBeVisible();
  await expect(stages.filter({ hasText: 'Stage 0 · New packages' }).getByRole('link', { name: 'New packages' }).first()).toHaveAttribute('href', '/guides/new-packages');
  const evidence = stages.filter({ hasText: 'Beside Stages 2–3 · Evidence' });
  await expect(evidence.getByRole('link', { name: 'Mutation testing' }).first()).toHaveAttribute('href', '/guides/mutation-testing');
  await expect(stages.filter({ hasText: 'Stage 1 · Fast' }).getByRole('link', { name: 'Fixture type' })).toHaveAttribute('href', '/test-types/fixture-type');

  const checks = page.getByRole('list', { name: 'Gate checks' }).getByRole('listitem');
  await expect(checks.filter({ hasText: 'Mutation testing' }).getByRole('link')).toHaveAttribute('href', '/guides/mutation-testing');
  // The e2e build includes drafts, so each written guide replaces its planned entry, and nothing is listed twice.
  for (const [title, href] of [['Pull request size', '/guides/pull-request-size'], ['New packages', '/guides/new-packages'], ['Secrets and customer data', '/guides/secrets-and-customer-data'], ['No tests removed or skipped', '/guides/no-tests-removed'], ['No real payment data', '/guides/no-real-payment-data']]) {
    await expect(checks.filter({ hasText: title }), title).toHaveCount(1);
    await expect(checks.filter({ hasText: title }).getByRole('link', { name: title, exact: true }), title).toHaveAttribute('href', href);
  }
  await expect(checks.filter({ hasText: /^Secrets/ }), 'no separate planned Secrets card').toHaveCount(1);
  await expect(page.getByRole('list', { name: 'Gate checks' }).getByText('planned', { exact: true }), 'every planned check has a page').toHaveCount(0);
  await expect(page.getByRole('main').getByRole('link', { name: 'All test types' })).toHaveAttribute('href', '/test-types');
});

test('the Quality gates tab is current on gate pages and test types', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Main' });
  for (const path of ['/quality-gates', '/guides/mutation-testing', '/test-types/unit', '/test-types']) {
    await page.goto(path);
    await expect(nav.getByRole('link', { name: 'Quality gates' }), path).toHaveAttribute('aria-current', 'page');
    await expect(nav.getByRole('link', { name: 'Guides' }), path).not.toHaveAttribute('aria-current', 'page');
  }
});

test('quality gates page links to SonarQube as a ready-made gate', async ({ page }) => {
  await page.goto('/quality-gates');
  const ready = page.getByRole('list', { name: 'Ready-made gates' });
  await ready.getByRole('link', { name: 'SonarQube quality gates' }).click();
  await expect(page).toHaveURL(/\/guides\/sonarqube-quality-gates\/?$/);
  await expect(page.getByRole('link', { name: 'Quality gate for agentic AI' }).first()).toHaveAttribute('href', /docs\.sonarsource\.com/);
  await expect(page.locator('table tr', { hasText: 'Coverage' }).first()).toContainText('80%');
  await page.goto('/radar');
  await expect(page.getByRole('heading', { level: 2, name: /SonarQube/ })).toContainText('Static analysis');
});

test('test types are tiles, like the ready-made gates: name, stage and what each answers', async ({ page }) => {
  await page.goto('/quality-gates');
  const types = page.getByRole('list', { name: 'Test types' });
  const unit = types.getByRole('listitem').filter({ has: page.getByRole('link', { name: 'Unit', exact: true }) });
  await expect(unit.getByRole('link', { name: 'Unit', exact: true })).toHaveAttribute('href', '/test-types/unit');
  await expect(unit).toContainText('Stage 1 · Fast');
  await expect(unit).toContainText('Fast tests for one piece of logic in isolation.');
  await expect(types.getByRole('link', { name: 'Mutation', exact: true })).toBeVisible();
  await expect(page.getByText('Which test answers which question')).toHaveCount(0);
});

test('a stage lists the test types that fit there but the lab does not run yet, apart from those it runs', async ({ page }) => {
  await page.goto('/quality-gates');
  const stages = page.getByRole('list', { name: 'Quality gate stages' }).locator(':scope > li');
  const smoke = stages.filter({ hasText: 'Stage 2 · Smoke' });
  const fits = smoke.getByRole('list', { name: 'Fits here, not in the lab yet' });
  await expect(fits.getByRole('link', { name: 'Fixture fit' })).toHaveAttribute('href', '/test-types/fixture-fit');
  await expect(smoke.getByRole('list', { name: 'Runs in this stage' }).getByRole('link', { name: 'Fixture fit' })).toHaveCount(0);
  // The e2e build includes drafts: contract tests fit beside the fast checks, integration tests at the smoke level.
  await expect(stages.filter({ hasText: 'Stage 1 · Fast' }).getByRole('list', { name: 'Fits here, not in the lab yet' }).getByRole('link', { name: 'Contract', exact: true })).toBeVisible();
  await expect(fits.getByRole('link', { name: 'Integration', exact: true })).toBeVisible();
});
