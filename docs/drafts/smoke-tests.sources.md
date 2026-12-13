# Sources for "Smoke tests" and "Write smoke tests"

Every source was fetched on **2026-12-12**. Each claim below was checked against the page text (curl plus a text search, a fetch with the quote compared, or, for the ISTQB glossary, the page read in a browser). Quotes are short and exact.

## Terms

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://glossary.istqb.org/en_US/term/smoke-testing (ISTQB Glossary V4.8.2; the page is rendered by JavaScript and was read in a browser) | Definition of smoke testing | "A test type to gain sufficient confidence that a test object is ready for planned testing." |
| https://glossary.istqb.org/en_US/search?term=sanity&exact_matches_first=true (browser) | "Sanity test" is not a term in the current ISTQB glossary | Search for "sanity": "No matches found" |
| https://glossary.istqb.org/en_US/term/regression-testing (browser) | Definition of regression testing | "A type of change-related testing to detect whether defects have been introduced or uncovered in unchanged areas of the software." |
| https://martinfowler.com/bliki/SyntheticMonitoring.html | Definition of synthetic monitoring, with alerts | "runs a subset of an application's automated tests against the live production system on a regular basis."; "The results are pushed into the monitoring service, which triggers alerts in case of failures." |

## Playwright

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://playwright.dev/docs/test-projects | What a project is | "A project is logical group of tests running with the same configuration." |
| same | Run one project | "Use the `--project` command line option to run a single project." |
| same | Smoke project example, no retries (code copied into the how-to) | "The \"Smoke\" project runs a small subset of tests without retries, and \"Default\" project runs all other tests with retries." Config: `name: 'Smoke', testMatch: /.*smoke.spec.ts/, retries: 0` and `name: 'Default', testIgnore: /.*smoke.spec.ts/, retries: 2` |
| same | `baseURL` per environment, production with no retries | "we can run our tests against a staging environment with 2 retries as well as against a production environment with 0 retries." |
| https://playwright.dev/docs/test-annotations | Tag syntax | "Note that tags must start with `@` symbol." Example `test('test login page', { tag: '@fast', }, ...)` |
| same | `--grep` and `--grep-invert` | `npx playwright test --grep @fast`; `npx playwright test --grep-invert @fast` |
| https://playwright.dev/docs/test-timeouts | No default global timeout | "There is no default global timeout, but you can set a reasonable one in the config" |

## GitHub Actions

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax | Job `timeout-minutes`, default 360 | "The maximum number of minutes to let a job run before GitHub automatically cancels it. Default: 360" |

## Author's reasoning (no outside source)

Marked on the page: sanity used loosely; why a post-deploy run catches what CI can't; few, fast, stable, shallow; roll back or alert; tags versus a code-owned folder; agents growing or weakening the smoke list; `needs: [smoke]` ordering.

## Lab (quality-golden-path at 36552189, re-checked at 73a2a9ac on 2026-12-13)

`playwright.config.ts`, `smoke/` and `.github/CODEOWNERS` are the same at both commits. Only `quality.yml` moved.

- `.github/workflows/quality.yml` lines 268-293 (at 73a2a9ac): the `smoke` job, Stage 2, `needs: [changes, packages, fast]`, `timeout-minutes: 5`, `npm run smoke`; its comment now says "10-23 s in CI".
- `playwright.config.ts` lines 19-22: `smoke` project by `testDir: 'smoke'`, `testMatch: '*.smoke.ts'`.
- `smoke/transfer-api.smoke.ts`: three API tests.
- `.github/CODEOWNERS` line 9: `/smoke/` has a code owner.
