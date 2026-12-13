# Sources for "End-to-end tests" and "Write end-to-end tests"

Every source was fetched on **2026-12-12**. Each quote below was checked word for word with `curl` against the page text (HTML tags removed, whitespace collapsed). Quotes are short and exact.

ISTQB is not cited: its glossary needs a browser, and it was not checked for this draft.

## Playwright

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://playwright.dev/docs/best-practices | Test what the user sees | "avoid relying on implementation details such as things which users will not typically use, see, or even know about" |
| same | Isolate every test | "Each test should be completely isolated from another test and should run independently with its own local storage, session storage, data, cookies etc." |
| same | Prefer user-facing locators to XPath or CSS | "Prefer user-facing attributes to XPath or CSS selectors" |
| https://playwright.dev/docs/locators | `getByRole()` first | "we recommend prioritizing user-facing attributes and explicit contracts such as" (then `page.getByRole()`) |
| https://playwright.dev/docs/test-assertions | Web-first assertions wait | "The following assertions will retry until the assertion passes, or the assertion timeout is reached." |
| https://playwright.dev/docs/auth | Reuse signed-in state | "Tests can load existing authenticated state." |
| same | `playwright/.auth` in `.gitignore` | "We recommend to create playwright/.auth directory and add it to your .gitignore ." |
| https://playwright.dev/docs/api-testing | Set up data through the API | "Prepare server side state before visiting the web application in a test." |
| https://playwright.dev/docs/api/class-testoptions | Trace modes | "'retain-on-failure' : Record a trace for every run, but keep it only for runs that failed."; "'on-first-retry' : Record and keep a trace only for the first retry of a test." |
| https://playwright.dev/docs/api/class-testconfig | `failOnFlakyTests` | "Whether to exit with an error if any tests are marked as flaky. Useful on CI." |
| https://playwright.dev/docs/test-sharding | What sharding is | "Sharding in Playwright means splitting your tests into smaller parts called \"shards\"." |
| same | `--shard=x/y` | "To shard the test suite, pass --shard=x/y to the command line." |
| https://playwright.dev/docs/test-parallel | Files run in parallel by default | "By default, test files are run in parallel." |
| same | `fullyParallel` | "You can configure entire project to have all tests in all files to run in parallel using testProject.fullyParallel or testConfig.fullyParallel ." |
| https://playwright.dev/docs/test-agents | Three test agents exist | "Playwright comes with three Playwright Test Agents out of the box:" (planner, generator, healer) |
| same | What the healer does | "healer executes the test suite and automatically repairs failing tests" |
| same | The healer may skip a test | "A passing test, or a skipped test if the healer believes that functionality is broken." |

## Practitioners

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://martinfowler.com/bliki/TestPyramid.html | UI end-to-end tests are costly | "tests that run end-to-end through the UI are: brittle, expensive to write, and time consuming to run." |
| same | Recorded UI tests break | "An enhancement to the system can easily end up breaking lots of such tests, which then have to be re-recorded." |
| https://martinfowler.com/articles/practical-test-pyramid.html | End-to-end tests are flaky | "They are notoriously flaky and often fail for unexpected and unforeseeable reasons." |
| https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html | End-to-end tests simulate users | "Typically, these tests simulate real user scenarios." |
| same | 70/20/10 first guess | "As a good first guess, Google often suggests a 70/20/10 split: 70% unit tests, 20% integration tests, and 10% end-to-end tests." |
| https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications | Testing trophy; the line is Guillermo Rauch's tweet, which the post embeds | "Write tests. Not too many. Mostly integration." |

## Author's reasoning (no outside source)

Marked on the pages: what a journey is; the comparison table's "how many" column; smoke versus end to end depth; `on-first-retry` records nothing at 0 retries; the four AI points; the example API setup endpoint; `timeout-minutes` with `--global-timeout`; the checks in "Check it works".

## Labs

- quality-golden-path at `4bb973d3`: `e2e/transfer-day.e2e.ts` lines 6-20 (a new customer per test, role and label locators) and 68-77 (REQ-TL-9 double click, then reload); `.github/workflows/quality.yml` lines 257-268 on the concept page and 257-295 on the how-to (Stage 3 e2e job, `needs: [changes, packages, fast, smoke]`, `timeout-minutes: 10`); `scripts/e2e.mjs` lines 9-13 (`--global-timeout=120000`); `playwright.config.ts` lines 8-22 (`retries: 0`, `trace: 'retain-on-failure'`, e2e project).
- playwright-test-ai-inspector at `1fec6ae4`: `tests/e2e/helpers/purchase-journey.ts` lines 18-36; `tests/pages/cart-page.ts` lines 20-50; `tests/auth.setup.ts` lines 11-19 (sign in once, save `storageState`); `tests/fixtures/auth.fixture.ts` lines 26-38 (`useSignedInSession()`, form sign-in for seeded-bug and drift runs); `playwright.config.ts` lines 55-60 (`retain-on-failure`) and 32-34 (`retries: 0`, `failOnFlakyTests` for runs with `--retries`); `.github/workflows/nightly-flaky.yml` (nightly `--retries=2`); `.github/workflows/playwright.yml` line 204 (`test` job `needs: [..., smoke]`).
- playwright-ai-qa-workflow at `32b47361`: `docs/reviews/healer-planted-bug.md` (no files changed, six tests left red).
