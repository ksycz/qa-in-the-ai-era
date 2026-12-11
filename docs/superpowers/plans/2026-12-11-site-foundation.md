# Site Foundation Implementation Plan (Plan 1 of 3)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A deployable Astro site in the approved "B v2" design, with every page template, content schema, lab-snippet embedding, search, news/roadmap/radar rendering and CI, proven by one fully written flagship page (Mutation testing) and two test-type pages.

**Architecture:** Static Astro site, content in typed content collections (Markdown/MDX + YAML). Code snippets come from the owner's public "lab" repos, fetched at build time at a pinned commit and cached; short web-only snippets live in `/snippets` and are typechecked. GitHub Actions run checks on every PR and deploy `main` to Cloudflare Pages.

**Tech Stack:** Node 22, TypeScript (strict), Astro (latest stable), MDX, Expressive Code, Pagefind, Vitest (+ Astro Container API), Playwright (+ @axe-core/playwright), zod (via `astro:content`), `yaml`, GitHub Actions, Cloudflare Pages (wrangler).

**Spec:** `docs/specs/2026-12-11-qa-ai-hub-design.md` (Czech). Visual reference: `docs/design/direction-b-v2.html`.

**The three plans:**
1. **This plan:** site foundation, design system, templates, one exemplar page per template, CI and deploy.
2. **News pipeline (spec 5.4):** search → dedupe → score/summarise → rolling PR. Written after this plan lands, because it writes into the `news` collection defined in Task 3.
3. **Content production:** the other 10 flagship pages, 19 test-type pages, radar entries and About. Each page is one task of the form "draft from named sources → owner review PR". Written after this plan, because it fills the templates built here.

## Global Constraints

- Site language: English. Repo, code, commits: English.
- Working title "QA in the AI Era". Keep it in one constant `SITE.title` in `src/site.ts`, since the name is still open.
- Repo: public, `github.com/ksycz/qa-in-the-ai-era` (builder's call on the name; the owner can rename it).
- Colors (exact): bg `#0d100f`, panel `#141917`, line `#232a27`, text `#e8ece9`, muted `#93a09a`, pass `#3ddc97`, fail `#ff5c5c`, flaky `#ffb020`, info `#7cc7ff`. No purple/cyan gradients. Color carries meaning (state), not decoration.
- Fonts: Bricolage Grotesque (headings), Inter (body), JetBrains Mono (code, labels, status lines). Self-host via `@fontsource`, no Google Fonts requests at runtime (privacy, no cookie banner).
- Dark mode only in v1. Text contrast meets WCAG 2.1 AA.
- Every page footer shows "AI-assisted, human-reviewed". Content license CC BY 4.0, code license MIT.
- Guide and test-type front-matter must include `author` and `reviewed` (ISO date).
- Page skeleton for guides: TL;DR → Why it matters → How it works (diagram) → Code → See it in the lab → What changes with AI.
- Test-type skeleton: What it is → The question it answers → When yes / when no → Code → Tools → What changes with AI → See it in the lab (optional).
- Code examples primarily TypeScript with Playwright and Vitest.
- Lab snippets always come from a **pinned commit**, never from a moving branch.
- No API keys in the repo. Secrets are added by the owner in GitHub settings.
- Analytics: Cloudflare Web Analytics only, cookie-free, enabled only when `PUBLIC_CF_ANALYTICS_TOKEN` is set.

## Review Focus

1. **Lab fetch fails at build time** (GitHub down, rate limit, offline laptop). Expected: the build uses the on-disk cache. With no cache it fails naming the lab, file and commit, and never ships an empty code block. Test: Task 5.
2. **An empty collection**, e.g. no news yet on launch day. Expected: Home and /news show an empty state, not a crash or a blank tile. Test: Tasks 9 and 10.
3. **Mutation score exactly at the threshold** (80% with a bar of 80%) and **zero mutants**. Expected: 80% passes (`>=`), and 0 mutants shows "no mutants", not `NaN%`. Test: Task 4.
4. **Broken internal links** from radar entries, test-type "Tools" blocks or guide lab links to pages that don't exist. Expected: the build fails and names the missing slug. Test: Task 12 (radar) and Task 7 (layout link check).
5. **Keyboard and no-JS use** of the news filter and search, plus contrast. Expected: the filter works as plain links without JS, search opens with a button as well as ⌘K, and axe reports no serious or critical violations. Test: Tasks 2, 10 and 13.

---

### Task 0: Owner setup (manual, done by the owner, not the builder)

- [ ] Create the empty public repo `ksycz/qa-in-the-ai-era` on GitHub (no README) and give the builder the URL.
- [ ] Later, before Task 14: create a free Cloudflare account, then add GitHub repo secrets `CLOUDFLARE_API_TOKEN` (permission: Cloudflare Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID`. Optional: `PUBLIC_CF_ANALYTICS_TOKEN`.
- [ ] After Task 14: in GitHub → Settings → Rules, protect `main` by requiring a PR and the `ci` check.

The builder writes these steps into `docs/OWNER-SETUP.md` in Task 14, with screenshots or links to the official docs.

---

### Task 1: Project scaffold and CI

**Files:**
- Create: `package.json`, `.nvmrc` (`22`), `astro.config.mjs`, `tsconfig.json` (extends `astro/tsconfigs/strict`), `vitest.config.ts` (uses `getViteConfig` from `astro/config`), `playwright.config.ts`, `eslint.config.js`, `.gitignore` (adds `.superpowers/`, `.cache/`, `dist/`), `src/site.ts`, `src/pages/index.astro` (placeholder), `.github/workflows/ci.yml`
- Test: `e2e/smoke.spec.ts`

**Interfaces:**
- Produces: npm scripts `dev`, `build` (astro build then pagefind), `preview`, `typecheck` (`astro check && tsc -p snippets`), `lint`, `test` (vitest run), `e2e` (playwright against `preview` on port 4321). `SITE = { title: 'QA in the AI Era', author: 'Katarzyna Vaňous', repo: 'https://github.com/ksycz/qa-in-the-ai-era' } as const`.

- [ ] **Step 1: Write the failing e2e smoke test**

```ts
test('home responds and has the site title', async ({ page }) => {
  const res = await page.goto('/');
  expect(res?.status()).toBe(200);
  await expect(page).toHaveTitle(/QA in the AI Era/);
});
```

- [ ] **Step 2: Run** `npm run build && npm run e2e`. Expected: FAIL (no project yet / title missing).
- [ ] **Step 3: Scaffold Astro** (TypeScript strict, MDX integration, Expressive Code integration) and a placeholder `index.astro` whose `<title>` is `SITE.title`.
- [ ] **Step 4: Run** `npm run build && npm run e2e`. Expected: PASS.
- [ ] **Step 5: Add `ci.yml`**: one job named `ci` on `pull_request` and `push` to `main` running `npm ci`, `lint`, `typecheck`, `test`, `build`, `npx playwright install --with-deps chromium`, `e2e`. Pin every third-party action to a full commit SHA. Cancel superseded runs with `concurrency`. Upload the Playwright report on failure.
- [ ] **Step 6: Commit** `chore: scaffold astro site with ci`

---

### Task 2: Design tokens, fonts and base layout

**Files:**
- Create: `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/SiteHeader.astro`, `src/components/SiteFooter.astro`
- Test: `e2e/layout.spec.ts`, `e2e/a11y.spec.ts`

**Interfaces:**
- Produces: CSS custom properties `--bg --panel --line --txt --muted --pass --fail --flaky --info --font-head --font-body --font-mono`. `BaseLayout` props `{ title: string; description: string; }` with slot. Nav items, in order: Guides `/guides`, Test types `/test-types`, Radar `/radar`, News `/news`, Roadmap `/roadmap`, About `/about`.

- [ ] **Step 1: Write failing tests**

```ts
test('footer discloses AI assistance and licenses', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer).toContainText('AI-assisted, human-reviewed');
  await expect(footer).toContainText('CC BY 4.0');
  await expect(footer).toContainText('MIT');
});
test('nav has the six sections in order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link'))
    .toHaveText(['Guides', 'Test types', 'Radar', 'News', 'Roadmap', 'About']);
});
// a11y.spec.ts: for each URL in A11Y_PAGES (grows in later tasks)
test('no serious or critical axe violations', async ({ page }) => {
  for (const url of A11Y_PAGES) {
    await page.goto(url);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(r.violations.filter(v => ['serious', 'critical'].includes(v.impact!))).toEqual([]);
  }
});
```

- [ ] **Step 2: Run** `npm run build && npm run e2e`. Expected: FAIL.
- [ ] **Step 3: Implement tokens** (exact colors from Global Constraints), `@fontsource` imports, BaseLayout with skip link, header (logo = 3×2 mutant-dot mark with one `--fail` dot, as in the mockup) and footer. `A11Y_PAGES = ['/']` exported from `e2e/pages.ts`.
- [ ] **Step 4: Run** the tests. Expected: PASS.
- [ ] **Step 5: Commit** `feat: design tokens and base layout`

---

### Task 3: Content collections and schemas

**Files:**
- Create: `src/content.config.ts`, `src/content/schemas.ts`, `data/labs.yaml`, `data/radar.yaml` (empty list), `src/content/news/.gitkeep`
- Test: `src/content/schemas.test.ts`

**Interfaces:**
- Produces (zod schemas exported from `schemas.ts`, used by `content.config.ts`):
  - `guideSchema`: `{ title: string; description: string; section: 'ai-assisted'|'agents'|'quality-gates'|'foundations'|'leading'; order: number; tldr: string; author: string; reviewed: Date; tags: string[]; labs: LabRef[]; status: 'published'|'draft' }`
  - `testTypeSchema`: `{ title; description; layer: 'unit'|'service'|'system'|'production'|'meta'; question: string; whenYes: string[]; whenNo: string[]; tools: { primary: ToolRef; alternatives: ToolRef[] }; author; reviewed; tags; labs: LabRef[]; status }` where `ToolRef = { name: string; radar?: string }` (radar entry id).
  - `newsSchema`: `{ title: string; url: string (url); source: string; date: Date; category: 'tools'|'agents'|'research'|'practices'|'testing-ai'; score: 1|2|3|4|5; summary: string; aiSummary: true }`
  - `labSchema`: `{ id: string; repo: string (url); commit: string (40-hex); description: string }` and `LabRef = { lab: string; label: string; path?: string; pr?: number }`
  - `radarSchema`: `{ id: string; name: string; ring: 'adopt'|'trial'|'assess'|'hold'; area: 'unit-integration'|'e2e'|'mutation'|'property'|'contract'|'performance'|'accessibility'|'security'|'ai-agents'|'evals'; what: string; why: string; pages: string[] }`
  - Collections: `guides` (`src/content/guides/**/*.mdx`), `testTypes` (`src/content/test-types/**/*.mdx`), `news` (`src/content/news/*.md`), `labs` (file loader `data/labs.yaml`), `radar` (file loader `data/radar.yaml`).
- `data/labs.yaml` seeded with the six labs: `quality-golden-path`, `playwright-ai-qa-workflow`, `playwright-test-ai-inspector`, `qa-agent-mini`, `ai-provenance-action`, `prompt-testing`, each under `https://github.com/ksycz/<id>`, `description` = the repo's GitHub description, `commit` = current default-branch HEAD SHA (look it up with `gh api repos/ksycz/<id>/commits/HEAD --jq .sha`).

- [ ] **Step 1: Write failing schema tests**: a valid guide parses; a guide without `reviewed` fails; a guide with `section: 'misc'` fails; a news item with `score: 6` fails; a news item with a non-URL `url` fails; a lab with `commit: 'main'` fails (must be a 40-hex SHA).
- [ ] **Step 2: Run** `npx vitest run src/content/schemas.test.ts`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement** the schemas and the collection config.
- [ ] **Step 4: Run** the tests. Expected: PASS. `npm run build` succeeds with empty collections.
- [ ] **Step 5: Commit** `feat: typed content collections`

---

### Task 4: Signature components

**Files:**
- Create: `src/components/viz/MutantGrid.astro`, `src/components/viz/mutation.ts`, `src/components/ui/StatusLine.astro`, `src/components/ui/GateBar.astro`, `src/components/ui/DiffHeadline.astro`, `src/components/ui/Led.astro`, `src/components/ui/Tile.astro`, `src/components/ui/StepFlow.astro`, `src/components/ui/Tldr.astro`
- Test: `src/components/viz/mutation.test.ts`, `src/components/components.test.ts` (Astro Container API)

**Interfaces:**
- Produces:
  - `mutationScore(killed: number, survived: number): { total: number; score: number | null; label: string }`: `score` is a percentage rounded to 2 decimals, `null` when `total === 0`; `label` is e.g. `"75%"` or `"no mutants"`.
  - `gateState(score: number | null, threshold: number): 'pass' | 'fail' | 'none'`: pass when `score >= threshold`.
  - `MutantGrid` props `{ killed: number; survived: number; threshold?: number /* default 80 */; order?: ('k'|'s')[] /* explicit cell order, else survived spread evenly */; caption: string }`. It renders cells with `data-state="killed|survived"`, the score, the bar with a threshold marker and an accessible text summary ("9 killed, 3 survived, 75%, below the 80% bar").
  - `StatusLine` props `{ items: { state: 'pass'|'fail'|'flaky'|'info'; text: string }[] }`. Glyphs: pass `✓`, fail `✗`, flaky/info `●`.
  - `GateBar` props `{ state: 'pass'|'fail'; label: string; detail?: string }`.
  - `DiffHeadline` props `{ before: string; deleted: string; inserted: string; after: string; level?: 1|2 }`. It renders `<del>`/`<ins>` so screen readers get both.
  - `Led` props `{ state }`; `Tile` props `{ label: string; state?: State; href?: string; size?: 'normal'|'big' }`; `StepFlow` props `{ steps: { title: string; text: string }[] }`; `Tldr` slot.

- [ ] **Step 1: Write failing tests**

```ts
expect(mutationScore(9, 3)).toEqual({ total: 12, score: 75, label: '75%' });
expect(mutationScore(0, 0)).toEqual({ total: 0, score: null, label: 'no mutants' });
expect(mutationScore(47, 2).score).toBe(95.92);
expect(gateState(80, 80)).toBe('pass');
expect(gateState(79.99, 80)).toBe('fail');
expect(gateState(null, 80)).toBe('none');
// container render
const html = await container.renderToString(MutantGrid, { props: { killed: 9, survived: 3, caption: 'Demo PR' } });
expect(html.match(/data-state="survived"/g)).toHaveLength(3);
expect(html).toContain('below the 80% bar');
```

- [ ] **Step 2: Run** `npx vitest run src/components`. Expected: FAIL.
- [ ] **Step 3: Implement** the components, styled from tokens to match the mockup.
- [ ] **Step 4: Run** the tests. Expected: PASS.
- [ ] **Step 5: Commit** `feat: signature ui components`

---

### Task 5: Lab snippet loader

**Files:**
- Create: `src/lib/labs.ts`, `src/components/code/LabSnippet.astro`, `scripts/check-labs.ts`
- Test: `src/lib/labs.test.ts`

**Interfaces:**
- Consumes: `labs` collection (Task 3).
- Produces:
  - `parseLines(spec: string): { start: number; end: number }`, which accepts `"13"` or `"10-24"` and throws on `"0"`, `"5-3"` or `"x"`.
  - `extractLines(source: string, range: {start; end}): string`, which throws `LabLineRangeError` naming the range and the file's line count when out of range.
  - `rawUrl(lab: Lab, path: string): string` → `https://raw.githubusercontent.com/ksycz/<id>/<commit>/<path>`; `blobUrl(lab, path, range)` → `https://github.com/ksycz/<id>/blob/<commit>/<path>#L<start>-L<end>`.
  - `loadLabFile(lab: Lab, path: string, opts?: { fetchImpl?: typeof fetch; cacheDir?: string }): Promise<string>` reads `.cache/labs/<id>/<commit>/<path>` first. On a miss it fetches (with `Authorization: Bearer $GITHUB_TOKEN` when set), writes the cache and returns the file. On a fetch failure with no cache it throws `LabFetchError` whose message contains the lab id, path and short commit.
  - `LabSnippet` props `{ lab: string; path: string; lines?: string; lang?: string; title?: string }`. It renders an Expressive Code block plus a "View in repo" link (`blobUrl`).
  - `scripts/check-labs.ts` (npm script `check:labs`) prints, for each lab, whether the pinned commit is behind the default branch (warning only, exit 0). It exits 1 only when a pinned commit does not exist.
- CI caches `.cache/labs` with `actions/cache` keyed on `hashFiles('data/labs.yaml')`.

- [ ] **Step 1: Write failing tests**, with `fetchImpl` stubbed:
  - `parseLines('10-24')` → `{start:10,end:24}`; `parseLines('5-3')` throws.
  - `extractLines('a\nb\nc', {start:2,end:3})` → `'b\nc'`; range `{start:2,end:9}` throws `LabLineRangeError` containing `"3 lines"`.
  - `rawUrl`/`blobUrl` exact strings for lab `quality-golden-path` with commit `'a'.repeat(40)`.
  - Cache hit: `fetchImpl` is never called.
  - Cache miss with a 200 response: the file is written to the cache dir and the text returned.
  - Fetch rejects with an empty cache: throws `LabFetchError` whose message contains `quality-golden-path`, the path and `aaaaaaa`.
  - Fetch rejects with a cached copy: returns the cached copy.
- [ ] **Step 2: Run** `npx vitest run src/lib/labs.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `labs.ts`, `LabSnippet.astro` and `check-labs.ts`.
- [ ] **Step 4: Run** the tests. Expected: PASS.
- [ ] **Step 5: Commit** `feat: pinned lab snippets with cache`

---

### Task 6: Local snippets

**Files:**
- Create: `snippets/tsconfig.json`, `snippets/package.json` (dev deps for the types the snippets import: `vitest`, `@playwright/test`, `fast-check`, `@pact-foundation/pact`, `@axe-core/playwright`, `@stryker-mutator/api`, `msw`, `testcontainers`, `@types/k6`), `snippets/README.md`, `src/components/code/LocalSnippet.astro`, `src/lib/snippets.ts`
- Test: `src/lib/snippets.test.ts`

**Interfaces:**
- Produces: `loadLocalSnippet(path: string, lines?: string): Promise<string>`, which resolves inside `snippets/` only (rejects `..`) and throws `SnippetNotFoundError` naming the path. `LocalSnippet` props `{ path: string; lines?: string; lang?: string; title?: string }`. It reuses `parseLines`/`extractLines` from Task 5. `npm run typecheck` includes `tsc -p snippets --noEmit`.

- [ ] **Step 1: Write failing tests**: loads `snippets/__fixtures__/hello.ts` lines 1-2; `'../package.json'` is rejected; a missing file throws `SnippetNotFoundError`.
- [ ] **Step 2: Run** them. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** them, plus `npm run typecheck`. Expected: PASS.
- [ ] **Step 5: Commit** `feat: typechecked local snippets`

---

### Task 7: Guide and test-type layouts

**Files:**
- Create: `src/layouts/GuideLayout.astro`, `src/layouts/TestTypeLayout.astro`, `src/components/nav/SectionNav.astro`, `src/components/nav/Breadcrumb.astro`, `src/components/LabLinks.astro`, `src/components/ToolsBlock.astro`, `src/pages/guides/[...slug].astro`, `src/pages/guides/index.astro`, `src/pages/test-types/[...slug].astro`, `src/pages/test-types/index.astro`, `src/lib/links.ts`
- Test: `e2e/templates.spec.ts`, `src/lib/links.test.ts`

**Interfaces:**
- Consumes: the `guides`, `testTypes`, `labs` and `radar` collections; components from Tasks 4–6.
- Produces:
  - Guide pages at `/guides/<slug>`. The layout renders: left `SectionNav` (guides of the same `section`, by `order`), mono breadcrumb `guides / <section> · <n> min` (reading time from word count / 230), title, `Tldr` from front-matter, MDX body, `LabLinks` ("See it in the lab": `label` linking to the PR `https://github.com/ksycz/<lab>/pull/<pr>` when `pr` is set, else the blob at the pinned commit), footer line `By <author> · reviewed <reviewed, e.g. 11 Dec 2026>`.
  - Test-type pages at `/test-types/<slug>`. The layout renders headings in fixed order from front-matter and body slots: "What it is" (body), "The question it answers" (`question`), "When yes / when no" (two lists), "Code" (body section via named MDX export or `<Code>` slot, builder's call), `ToolsBlock` (primary and alternatives, each linking to `/radar#<radar>` when `radar` is set), "What changes with AI" (body), `LabLinks` when `labs` is non-empty.
  - `/test-types` index: a map grouped by `layer` (unit → service → system → production → meta), each card showing title and `question`.
  - `/guides` index: grouped by `section`.
  - `assertLinksResolve(refs: { from: string; to: string }[], known: Set<string>): void` throws listing every missing `to`. It is called at build time for ToolRef radar ids, LabRef lab ids and `radar.pages`.
  - Drafts (`status: 'draft'`) are built in `dev` only, never in production builds.
- Fixtures: `src/content/guides/_fixture.mdx` and `src/content/test-types/_fixture.mdx` exist only when `FIXTURES=1` (collection loader pattern excludes `_*` otherwise). e2e runs a fixtures build.

- [ ] **Step 1: Write failing tests**
  - e2e: the fixture guide shows the breadcrumb text `guides / quality-gates`, a TL;DR region, "See it in the lab" linking to `https://github.com/ksycz/quality-golden-path/pull/9`, and `reviewed 11 Dec 2026`.
  - e2e: the fixture test type shows the h2 headings in order `What it is`, `The question it answers`, `When yes / when no`, `Code`, `Tools`, `What changes with AI`.
  - unit: `assertLinksResolve([{from:'radar:stryker',to:'guides/nope'}], new Set(['guides/mutation-testing']))` throws a message containing `guides/nope` and `radar:stryker`.
  - e2e: the fixture `src/content/guides/draft-fixture.mdx` (`status: draft`, present only with `FIXTURES=1`) is absent from the production build (`/guides/draft-fixture` → 404).
- [ ] **Step 2: Run** `FIXTURES=1 npm run build && npm run e2e -- templates` and `npx vitest run src/lib/links.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** the layouts, pages and link check. Add `/guides` and `/test-types` and both fixture pages to `A11Y_PAGES`.
- [ ] **Step 4: Run** the tests. Expected: PASS, a11y included.
- [ ] **Step 5: Commit** `feat: guide and test-type templates`

---

### Task 8: Exemplar content: Mutation testing guide + two test types

**Files:**
- Create: `src/content/guides/mutation-testing.mdx`, `src/content/test-types/mutation.mdx`, `src/content/test-types/unit.mdx`, `snippets/mutation/stryker.config.mjs`, `snippets/unit/transfer-limit.test.ts`
- Modify: `data/radar.yaml` (add `vitest`, `stryker`, `fast-check` entries)
- Test: `e2e/mutation-guide.spec.ts`

**Interfaces:**
- Consumes: everything above.
- Sources (the only sources): spec 5.2 item 1; the owner's deck slides 12–16 (mutation steps, the `<` vs `<=` table, "Why 80%, not 100%", gate cost, PR 9 and PR 25); `quality-golden-path` README and PR 9/25. No invented numbers: use 9 killed / 3 survived / 75% (PR 9) and 47 killed / 2 survived / 95.92% (PR 25).
- `mutation-testing.mdx` follows the guide skeleton and includes: `StepFlow` (Plant a bug → Run the tests → Score), the three-row table "Test · Agent's code `<` · Mutant `<=` · What it tells us", a `LabSnippet` of `src/single-transfer-limit.ts` around the limit check at the pinned commit (builder finds the lines), a Vitest test for €2,000.00 / €2,000.01, `MutantGrid` for PR 9 and PR 25, a "When to use / when not" section, "What changes with AI", and lab links to PR 9 and PR 25.
- Front-matter: `section: quality-gates`, `order: 1`, `author: Katarzyna Vaňous`, `reviewed`: the date the owner approves the PR, `status: draft` until then.

- [ ] **Step 1: Write failing e2e test**: `/guides/mutation-testing` shows `75%` and `95.92%`, three survived cells in the first grid, the `GateBar` text `can this PR merge?`, a "View in repo" link starting with `https://github.com/ksycz/quality-golden-path/blob/`, and h2s in the guide skeleton order. `/test-types/mutation` links to `/guides/mutation-testing`.
- [ ] **Step 2: Run** it. Expected: FAIL.
- [ ] **Step 3: Draft the three pages** from the sources above, in plain English and short sentences. Every page adds something the README doesn't: a diagram, a comparison, or when to use it and when not.
- [ ] **Step 4: Run** `npm run typecheck && npm run build && npm run e2e`. Expected: PASS. Add the three URLs to `A11Y_PAGES`.
- [ ] **Step 5: Commit** `content: mutation testing guide and first test types (draft)`, then open a PR for the **owner's content review**. Flip `status: published` and set `reviewed` only after the owner approves.

---

### Task 9: Home page

**Files:**
- Modify: `src/pages/index.astro`
- Create: `src/lib/home.ts`
- Test: `src/lib/home.test.ts`, `e2e/home.spec.ts`

**Interfaces:**
- Consumes: the `guides`, `testTypes` and `news` collections; `DiffHeadline`, `StatusLine`, `Tile`, `MutantGrid`, `GateBar`.
- Produces: `homeStats(guides, testTypes, news, today: Date): { guides: number; testTypes: number; newsLine: { state: 'flaky'|'info'; text: string } }`. Only published entries are counted. `newsLine` text is `news updated today` when the newest item is from `today` (UTC), `news updated <n>d ago` otherwise, and `no news yet` when empty.
- Hero copy (exact): DiffHeadline before `Quality `, deleted `checked by hand`, inserted `proven by gates`, after `, when agents write the code.` Lede: `Metrics, quality gates, test types and agentic testing, with TypeScript, Playwright and Vitest examples from running labs.`
- Bento tiles: flagship (Mutation testing, with the PR 9 grid and the gate bar), Test types (the layer list), News (latest 2), Good or lucky? (2×2 quadrant), SRE (Confirm it in production). Each tile links to its page. A tile whose target page is not yet published shows `coming soon` instead of a link.
- Below the bento: "Latest news" (up to 8) and "Labs" (the six labs as cards with their `description` from `labs.yaml`).

- [ ] **Step 1: Write failing tests**: `homeStats` with 0 news → `{state:'info', text:'no news yet'}`; with one news item from today → `news updated today`; drafts not counted. e2e: the hero `<del>` has text `checked by hand` and the `<ins>` has text `proven by gates`; with zero news the News tile shows `No news yet` and the page has no console errors.
- [ ] **Step 2: Run** them. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** them. Expected: PASS (a11y on `/` included).
- [ ] **Step 5: Commit** `feat: home page`

---

### Task 10: News list

**Files:**
- Create: `src/pages/news/index.astro`, `src/pages/news/[category].astro`, `src/components/NewsItem.astro`, `src/content/news/_fixture-*.md` (3 fixture items, `FIXTURES=1` only)
- Test: `e2e/news.spec.ts`

**Interfaces:**
- Consumes: the `news` collection.
- Produces: `/news` (all, newest first) and `/news/<category>` (static page per category from the enum). The filter is a row of plain links (works without JS); the current one has `aria-current="page"`. `NewsItem` shows the title linking to `url` (`rel="noopener noreferrer"`, `target="_blank"`), the source, the date, a category LED and the label `AI summary`. Empty list → `No news yet. The first items arrive after the next daily run.`
- Category labels: tools → `Tools & releases`, agents → `Agents`, research → `Research`, practices → `Practices & case studies`, testing-ai → `Testing AI systems`.

- [ ] **Step 1: Write failing e2e tests** (fixtures build): `/news` lists 3 items newest first; `/news/agents` lists only agent items and its filter link has `aria-current="page"`; every item shows `AI summary`; external links have `rel` containing `noopener`; with JS disabled (`javaScriptEnabled: false`), clicking `Research` navigates to `/news/research`.
- [ ] **Step 2: Run** them. Expected: FAIL.
- [ ] **Step 3: Implement.** Add `/news` to `A11Y_PAGES`.
- [ ] **Step 4: Run** them. Expected: PASS.
- [ ] **Step 5: Commit** `feat: news list with category filter`

---

### Task 11: Roadmap

**Files:**
- Create: `ROADMAP.md`, `src/lib/roadmap.ts`, `src/pages/roadmap.astro`
- Test: `src/lib/roadmap.test.ts`, `e2e/roadmap.spec.ts`

**Interfaces:**
- Produces: `parseRoadmap(md: string): { done: Item[]; next: Item[]; later: Item[]; leftOut: Item[]; warnings: string[] }`, where `Item = { text: string }`, taken from the top-level bullets under `## Done`, `## Next`, `## Later` and `## Left out on purpose` (case-insensitive). A missing section gives an empty list. An unknown `##` heading adds a warning, and the build logs warnings without failing.
- `ROADMAP.md` initial content, from spec 5.6:
  - Done: site foundation (this plan).
  - Next: v1 pages (10 flagship guides, 19 test types, radar, About), news pipeline, then the remaining section 1–4 pages with Contract testing (own lab) first.
  - Later: Testing AI Systems, semantic search, Ask the site, newsletter, light mode.
  - Left out on purpose: accounts, comments, fully automatic publishing.
- `/roadmap` renders four columns as a timeline, using LEDs for state: done = pass, next = info, later = muted, left out = fail.

- [ ] **Step 1: Write failing tests**: a parse of a fixture with all four sections; a missing `## Later` gives `later: []`; `## Someday` gives one warning; nested bullets fold into their parent's text. e2e: `/roadmap` shows the four headings and the first Next item.
- [ ] **Step 2: Run** them. Expected: FAIL.
- [ ] **Step 3: Implement.** Add `/roadmap` to `A11Y_PAGES`.
- [ ] **Step 4: Run** them. Expected: PASS.
- [ ] **Step 5: Commit** `feat: roadmap page from ROADMAP.md`

---

### Task 12: Tools radar

**Files:**
- Create: `src/pages/radar.astro`, `src/components/viz/Radar.astro`, `src/lib/radar.ts`
- Test: `src/lib/radar.test.ts`, `e2e/radar.spec.ts`

**Interfaces:**
- Consumes: the `radar` collection and `assertLinksResolve` (Task 7).
- Produces: `groupRadar(entries): Record<Ring, Record<Area, Entry[]>>` (rings in order adopt, trial, assess, hold; entries alphabetical). `/radar` shows an SVG quarter-ring visual (rings concentric, areas as sectors, one dot per entry linking to `#<id>`) plus an accessible list below with an anchor `id=<id>` per entry showing name, ring, area, what, why and links to `pages`. The build fails when a `pages` entry is not a known page slug (`guides/<slug>` or `test-types/<slug>`).

- [ ] **Step 1: Write failing tests**: `groupRadar` ordering; an entry pointing at `guides/nope` fails the build check with a message naming the entry id. e2e: `/radar#stryker` exists and links to `/guides/mutation-testing`; the SVG has one dot per entry.
- [ ] **Step 2: Run** them. Expected: FAIL.
- [ ] **Step 3: Implement.** Add `/radar` to `A11Y_PAGES`.
- [ ] **Step 4: Run** them. Expected: PASS.
- [ ] **Step 5: Commit** `feat: tools radar`

---

### Task 13: About page and search

**Files:**
- Create: `src/pages/about.astro`, `src/components/Search.astro`
- Modify: `src/components/SiteHeader.astro`, `package.json` (`build` runs `pagefind --site dist`)
- Test: `e2e/search.spec.ts`, `e2e/about.spec.ts`

**Interfaces:**
- Produces: `/about` with placeholder text clearly marked `TODO(owner): bio and links` in the source (rendered as a short neutral line "About the author: coming soon"), the "How this site is made" section (AI-assisted, human-reviewed; labs at pinned commits; news AI summaries curated by a person) and the license section. Search: Pagefind UI in a dialog opened by a header button labelled `Search` and by ⌘K / Ctrl+K. Pagefind indexes only `<main>` (`data-pagefind-body`), excluding nav and footer.

- [ ] **Step 1: Write failing e2e tests**: clicking the `Search` button opens a dialog with focus in the input; typing `mutation` lists `/guides/mutation-testing`; Escape closes it and returns focus to the button; `Control+K` opens it; `/about` contains `AI-assisted, human-reviewed`.
- [ ] **Step 2: Run** `npm run build && npm run e2e -- search about`. Expected: FAIL.
- [ ] **Step 3: Implement.** Add `/about` to `A11Y_PAGES`.
- [ ] **Step 4: Run** them. Expected: PASS.
- [ ] **Step 5: Commit** `feat: about page and site search`

---

### Task 14: Deploy, analytics, licenses and README

**Files:**
- Create: `.github/workflows/deploy.yml`, `LICENSE` (MIT), `LICENSE-CONTENT` (CC BY 4.0, covering `src/content/**` and `ROADMAP.md`), `README.md`, `docs/OWNER-SETUP.md`, `public/_headers`
- Modify: `src/layouts/BaseLayout.astro` (analytics beacon only when `PUBLIC_CF_ANALYTICS_TOKEN` is set)
- Test: `e2e/analytics.spec.ts`

**Interfaces:**
- Produces: `deploy.yml` on push to `main`: build, then `wrangler pages deploy dist --project-name qa-in-the-ai-era`, using `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. When the secrets are missing, the job is skipped with a notice (`if: ${{ secrets.CLOUDFLARE_API_TOKEN != '' }}` via an env check) rather than failing. `public/_headers` sets `Content-Security-Policy` allowing self and `static.cloudflareinsights.com`, plus `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`. The README covers what the site is, how to run it, how content and labs work, how to bump a lab commit (`npm run check:labs`, then edit `data/labs.yaml`) and the owner review flow. `docs/OWNER-SETUP.md` covers Task 0 in step-by-step form.

- [ ] **Step 1: Write failing e2e tests**: without the token, the page has no `cloudflareinsights` script; with `PUBLIC_CF_ANALYTICS_TOKEN=test` at build time, it has exactly one; no request goes to `fonts.googleapis.com` on `/` (check network requests).
- [ ] **Step 2: Run** them. Expected: FAIL (where the beacon logic is missing).
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** the full suite: `npm run lint && npm run typecheck && npm test && npm run build && npm run e2e`. Expected: all PASS.
- [ ] **Step 5: Commit** `chore: deploy workflow, licenses, readme`, then hand over `docs/OWNER-SETUP.md` steps 2–3 to the owner.
