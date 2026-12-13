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
  // The cards stay short: guides are linked from "Gate checks" below, not from the stages.
  await expect(stages.locator('a[href^="/guides/"]')).toHaveCount(0);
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

const pipeline = (page: import('@playwright/test').Page) => page.getByRole('list', { name: 'Quality gate stages' }).locator(':scope > li');
const card = (page: import('@playwright/test').Page, title: string) => pipeline(page).filter({ has: page.getByRole('heading', { name: title, exact: true }) });

test('the gate reads as a pipeline: stages in running order, each saying when it starts', async ({ page }) => {
  await page.goto('/quality-gates');
  const stages = pipeline(page);
  await expect(stages.getByRole('heading')).toHaveText(['Stage 0 · PR checks', 'Stage 0 · New packages', 'Stage 1 · Fast', 'Evidence', 'Stage 2 · Smoke', 'Stage 3 · End to end', 'gate']);
  await expect(stages.locator('.when')).toHaveText(['starts at once · only the gate waits for it', 'starts at once', 'after New packages', 'after Stage 1, at the same time as Stages 2 and 3', 'after Stage 1', 'after Stage 2', 'after every stage']);
  await expect(card(page, 'Evidence').locator('.when')).toHaveText('after Stage 1, at the same time as Stages 2 and 3');
  await expect(card(page, 'Stage 1 · Fast').getByRole('list', { name: 'Checks' }).getByRole('listitem')).toHaveText(['lint', 'types', 'tests', 'risks']);
  await expect(card(page, 'gate').getByRole('list', { name: 'Checks' })).toHaveText('can this PR merge?');
  // "Tests here" is what the eye reads; "Runs in this stage" stays the list's name.
  const fast = card(page, 'Stage 1 · Fast');
  await expect(fast.getByText('Tests here', { exact: true })).toBeVisible();
  await expect(fast.getByRole('list', { name: 'Fits here, not in the lab yet' }).getByRole('listitem').filter({ hasText: 'Contract' })).toHaveText('Contract, fits here');

  // A fits-here test type is still a link, so it has the link colour; only ", fits here" is muted.
  const color = (l: import('@playwright/test').Locator) => l.evaluate((el) => getComputedStyle(el).color);
  const runsLink = fast.getByRole('list', { name: 'Runs in this stage' }).getByRole('link').first();
  const fitsLink = fast.getByRole('list', { name: 'Fits here, not in the lab yet' }).getByRole('link', { name: 'Contract', exact: true });
  expect(await color(fitsLink)).toBe(await color(runsLink));
});

test('no test type is listed under Stage 0, where no tests run', async ({ page }) => {
  await page.goto('/quality-gates');
  for (const title of ['Stage 0 · PR checks', 'Stage 0 · New packages']) {
    await expect(card(page, title).getByRole('list', { name: 'Runs in this stage' })).toHaveCount(0);
  }
});

test.describe('the pipeline on a wide screen', () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  test('runs left to right, with the two Stage 0 jobs in one column', async ({ page }) => {
    await page.goto('/quality-gates');
    const box = async (title: string) => (await card(page, title).boundingBox())!;
    const [pr, pkgs, fast, smoke, e2e, evidence, gate] = await Promise.all(['Stage 0 · PR checks', 'Stage 0 · New packages', 'Stage 1 · Fast', 'Stage 2 · Smoke', 'Stage 3 · End to end', 'Evidence', 'gate'].map(box));
    expect(Math.abs(pr.x - pkgs.x), 'Stage 0 jobs share a column').toBeLessThan(2);
    expect(pr.y, 'PR checks sits under the main chain').toBeGreaterThan(pkgs.y + pkgs.height);
    expect(Math.abs(evidence.y - pr.y), 'PR checks and Evidence share the second row').toBeLessThan(2);
    expect(Math.abs(fast.width - pkgs.width), 'columns are equally wide').toBeLessThan(2);
    expect(Math.abs(fast.y - gate.y), 'tops align in a row').toBeLessThan(2);
    // On a laptop the second row starts on the first screen of the pipeline. Evidence's top, not the list's
    // height, is what the reader needs to see, and it doesn't grow when PR checks gets another check.
    const list = (await page.getByRole('list', { name: 'Quality gate stages' }).boundingBox())!;
    expect(evidence.y - list.y, 'Evidence starts within 450px of the pipeline top').toBeLessThan(450);
    expect(Math.abs(pkgs.y - fast.y), 'New packages → Stage 1 is one row').toBeLessThan(2);
    // An arrow means "the next column waits for this card": only the gate waits for PR checks.
    await expect(card(page, 'Stage 0 · PR checks').locator('.arrow')).toHaveCount(0);
    await expect(card(page, 'Stage 0 · New packages').locator('.arrow')).toHaveCount(1);
    await expect(card(page, 'Evidence').locator('.arrow')).toHaveCount(1);
    expect(fast.x, 'Stage 1 right of Stage 0').toBeGreaterThan(pr.x + pr.width);
    expect(smoke.x, 'Smoke right of Stage 1').toBeGreaterThan(fast.x + fast.width);
    expect(e2e.x, 'End to end right of Smoke').toBeGreaterThan(smoke.x + smoke.width);
    expect(gate.x, 'the gate is last').toBeGreaterThan(e2e.x + e2e.width);
    expect(evidence.y, 'Evidence sits under the main line').toBeGreaterThan(smoke.y + smoke.height);
    expect(Math.abs(evidence.x - smoke.x), 'Evidence starts under Smoke').toBeLessThan(2);
    expect(evidence.x + evidence.width, 'and spans to End to end').toBeGreaterThan(e2e.x + e2e.width / 2);
  });
});

test.describe('the pipeline on a phone', () => {
  test.use({ viewport: { width: 375, height: 812 } });
  test('is one column in running order, with no sideways scroll', async ({ page }) => {
    await page.goto('/quality-gates');
    const boxes = await pipeline(page).evaluateAll((lis) => lis.map((li) => li.getBoundingClientRect().toJSON() as DOMRect));
    for (let i = 1; i < boxes.length; i++) {
      expect(Math.abs(boxes[i].x - boxes[0].x), `card ${i} in the one column`).toBeLessThan(2);
      expect(boxes[i].y, `card ${i} below card ${i - 1}`).toBeGreaterThanOrEqual(boxes[i - 1].y + boxes[i - 1].height);
    }
    await expect(card(page, 'Evidence').locator('.when')).toBeVisible();
    const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
    expect(scroll).toBeLessThanOrEqual(client);
  });
});
