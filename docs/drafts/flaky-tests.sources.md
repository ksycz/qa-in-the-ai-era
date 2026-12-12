# Sources for "Flaky tests in the AI era" and "Handle flaky tests"

Every source was fetched on **2026-12-12**. Each claim below was checked against the page text (curl plus a text search; the release notes through `gh api`). Quotes are short and exact.

## Research and practice

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html | Definition of a flaky test | "a test that exhibits both a passing and a failing result with the same code" |
| same | About 1.5% of all test runs flaky | "we see a continual rate of about 1.5% of all test runs reporting a \"flaky\" result" |
| same | Almost 16% of tests have some flakiness | "Almost 16% of our tests have some level of flakiness associated with them!" |
| same | 84% of pass-to-fail transitions involve a flaky test | "about 84% of the transitions we observe from pass to fail involve a flaky test!" |
| same | People dismiss real failures as flaky | "developers dismiss a failing result as flaky only to later realize that it was a legitimate failure" |
| same | Automatic quarantine; off the critical path; files a bug | "it automatically quarantines the test. Quarantining removes the test from the critical path and files a bug for developers" |
| https://testing.googleblog.com/2020/12/test-flakiness-one-of-main-challenges.html | Causes grouped by component | "let's group the sources of flakiness by the components under which tests are run" |
| same | Causes in the tests: data and system state, system time, timing, order | "Invalid assumptions about the state of test data."; "An example can be the system time."; "Dependencies on the timing of the application. Dependencies on the order in which the tests are run." |
| same | Application causes include races; environment causes include network and other tasks | "Race conditions."; "Networking failures or instability."; "Resources being consumed by other tasks/services not related to the tests being run." |
| https://mir.cs.illinois.edu/lamyaa/publications/fse14.pdf | Luo et al.: 201 commits, 51 projects, root causes classified, fix strategies described | Abstract: "We study in detail a total of 201 commits that likely fix flaky tests in 51 open-source projects. We classify the most common root causes of flaky tests ... and describe common strategies that developers use to fix flaky tests." (Only the abstract could be extracted from the PDF, so the draft cites no per-category percentages.) |

## Playwright

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://playwright.dev/docs/api/class-page#page-wait-for-timeout | Tests that wait for time are flaky | "Never wait for timeout in production. Tests that wait for time are inherently flaky. Use Locator actions and web assertions that wait automatically." |
| https://playwright.dev/docs/actionability | Actionability checks and auto-waiting | "Playwright performs a range of actionability checks on the elements before making actions"; "It auto-waits for all the relevant checks to pass" |
| https://playwright.dev/docs/test-retries | Passed, flaky, failed | "\"flaky\" - tests that failed on the first run, but passed when retried" |
| same | New worker after a failure, `beforeAll` runs again | "Should any test fail, Playwright Test will discard the entire worker process"; the example shows "Worker process #2 starts beforeAll hook runs again" |
| same | Conditional retries | "The number of retries can depend on the error. Give a list of entries, each with a count and an optional condition regular expression." |
| same | `testInfo.retry` | "You can detect retries at runtime with testInfo.retry" |
| https://playwright.dev/docs/api/class-testconfig#test-config-fail-on-flaky-tests | `failOnFlakyTests`, useful on CI | "Whether to exit with an error if any tests are marked as flaky. Useful on CI." (Added in v1.52) |
| https://github.com/microsoft/playwright/releases/tag/v1.66.0 | 1.66 added retry rules matched on the error message | "now accept a list of rules that set the number of retries based on the error message. The largest matching `count` applies"; example `{ count: 3, condition: /Target crashed|worker process exited unexpectedly/ }` |
| https://playwright.dev/docs/test-cli | `--repeat-each`, `--trace retain-on-failure` | "--repeat-each <N> Run each test N times"; "--trace <mode> Force tracing mode, can be on, off, on-first-retry, on-all-retries, retain-on-failure" |
| https://github.com/mskelton/eslint-plugin-playwright/blob/main/docs/rules/no-wait-for-timeout.md | The lint rule | "Disallow usage of `page.waitForTimeout`" |

## Author's reasoning (no outside source)

- The gate-time sum (40 s test, `retries: 3`, five tests).
- Quarantine needs a code owner's approval, an owner and an end date.
- The "What changes with AI" points.
- The `count: 0` default in the retry-rules example.

## Lab references (pinned commits from data/labs.yaml)

- playwright-test-ai-inspector @ 34b3c7a: `playwright.config.ts` line 25 `retries: process.env.CI ? 2 : 0`, line 47 `trace: 'on-first-retry'`; `eslint.config.mjs` line 30 `'playwright/no-wait-for-timeout': 'error'`; `AGENTS.md` line 23 "Fix a flaky test at its cause"; `tests/pages/checkout-page.ts` `placeOrder({ waitForConfirmation })` waits for the confirmation URL (commit d777a07, "navigate before clearing cart to stop Place order flake"); `ai/flaky-detector/README.md`.
- quality-golden-path @ 5fe2416: `playwright.config.ts` line 10 `retries: 0, // a flaky test is a bug to fix, not to retry`; `ROADMAP.md` line 71 plans flaky-test quarantine.
