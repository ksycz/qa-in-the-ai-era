# Sources for "Faster quality gates" and "Speed up a quality gate"

Every source was fetched on **2026-12-12**. Each claim below was checked against the page text (a fetch with the quote compared, or curl plus a text search). Quotes are short and exact.

**Re-checked on 2026-12-13**, after merging main: every URL below loaded (HTTP 200) and every quote was found again with curl plus a text search of the page with its HTML tags removed. The concurrency page now also documents a `queue` setting; its row is added below.

## GitHub Actions

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency | `cancel-in-progress: true` cancels the older run in the same group | "To also cancel any currently running job or workflow in the same concurrency group, specify `cancel-in-progress: true`." |
| https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations | A matrix runs one job definition many times, once per combination of values | "A matrix strategy lets you use variables in a single job definition to automatically create multiple job runs that are based on the combinations of the variables." (fetched 2026-12-13 from the docs article API, checked word for word) |
| https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency | At most one running and one pending run per group | "there can be at most one running job or workflow in a concurrency group at any time"; "At most one job or workflow run can be `pending` in the concurrency group." |
| https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency | `github.run_id` as a per-run key | Section "Example: Using a fallback value": `group: ${{ github.head_ref \|\| github.run_id }}` |
| https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency (re-checked 2026-12-13) | One pending run is only the default; `queue: max` keeps up to 100, and can't be used with `cancel-in-progress: true` | "single (default): At most one job or workflow run can be `pending` in the concurrency group."; "Up to 100 jobs or workflow runs can be pending in the concurrency group."; "The combination of `queue: max` and `cancel-in-progress: true` is not allowed" |
| https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax (curl + text search) | Jobs run in parallel by default | "A workflow run is made up of one or more jobs, which run in parallel by default." |
| same | `needs` | "needs to identify any jobs that must complete successfully before this job will run." |
| same | `timeout-minutes`, default 360 | "The maximum number of minutes to let a job run before GitHub automatically cancels it."; "Default: 360" |
| same | Path filter runs the workflow if one path matches | "If at least one path matches a pattern in the `paths` filter, the workflow runs." |
| same | A workflow skipped by a path filter leaves required checks pending and blocks the PR | "If a workflow is skipped due to path filtering, branch filtering, or a commit message, then checks associated with that workflow will remain in a \"Pending\" state."; "A pull request that requires those checks to be successful will be blocked from merging." |
| https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching | Cache scope: current branch, default branch, and for PRs the base branch | "Workflow runs can restore caches created in either the current branch or the default branch (usually `main`)."; "If a workflow run is triggered for a pull request, it can also restore caches created in the base branch" |
| same | `restore-keys` on a miss | "`restore-keys` allows you to specify a list of alternate restore keys to use when there is a cache miss on `key`." |
| same | Don't cache secrets | "Don't store sensitive information in a cache." |
| same | Cache size limit | "By default, the limit is 10 GB per repository" |
| https://github.com/actions/setup-node | `cache` input, supported managers | "Used to specify a package manager for caching in the default directory. Supported values: npm, yarn, pnpm." |
| same | Doesn't cache `node_modules` | "The action does not cache `node_modules`" |
| https://github.com/actions/cache | `key` and `restore-keys` | "An explicit key for a cache entry."; "An ordered multiline string listing the prefix-matched keys" |

## Playwright

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://playwright.dev/docs/test-sharding | `--shard=x/y` | "To shard the test suite, pass `--shard=x/y` to the command line." |
| same | Merge shard reports with the blob reporter | "Start with adding `blob` reporter to the config when running on CI:" |
| https://playwright.dev/docs/test-parallel | Worker processes | "Playwright Test runs tests in parallel. In order to achieve that, it runs several worker processes that run at the same time." |
| https://playwright.dev/docs/test-timeouts | Timeout for the whole run | "Playwright Test supports a timeout for the whole test run." |
| https://playwright.dev/docs/test-cli | `--global-timeout` | "Maximum time this test suite can run in milliseconds (default: unlimited)." |
| https://playwright.dev/docs/ci | Caching browsers not recommended | "Caching browser binaries is not recommended, since the amount of time it takes to restore the cache is comparable" |

## Vitest

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://vitest.dev/guide/cli | `--changed` | "Run tests that are affected by the changed files (default: `false`)" |
| same | `vitest related` | "Run only tests that cover a list of source files." |
| https://vitest.dev/guide/improving-performance | Sharding | "Test sharding is a process of splitting your test suite into groups, or shards." |
| same | `--shard` with blob reporter, then `--merge-reports` | "To split Vitest tests on multiple different runs, use"; code `vitest run --reporter=blob --shard=1/3`; "Collect the results stored in `.vitest/blob/` directory from each machine and merge them with" `vitest run --merge-reports` |

## Stryker

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://stryker-mutator.io/docs/stryker-js/incremental/ | Incremental mode reuses results for unchanged code | "StrykerJS will track the changes you make to your code and tests and only runs mutation testing on the changed code."; "it will read this JSON file and try to reuse as much of it as possible." |
| https://stryker-mutator.io/docs/stryker-js/configuration/ | `mutate` chooses files | "With `mutate` you configure the subset of files or just one specific file to be mutated." |
| same | Threshold fails the build | "`mutation score < break`: Error! Stryker will exit with exit code 1, indicating a build failure." |

## npm

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.npmjs.com/cli/commands/npm-ci (the docs page rendered empty to the fetcher; text checked in its source, https://raw.githubusercontent.com/npm/cli/latest/docs/lib/content/commands/npm-ci.md) | For CI | "meant to be used in automated environments such as test platforms, continuous integration, and deployment" |
| same | Fails on a lock file mismatch | "`npm ci` will exit with an error, instead of updating the package lock." |
| same | Removes `node_modules` | "If a `node_modules` is already present, it will be automatically removed before `npm ci` begins its install." |

## Lab (quality-golden-path at 81851dc, the pin in data/labs.yaml)

Re-checked on 2026-12-13. The files below are identical at 81851dc and at cf64fa3 (PR 65, payment reference), so the line numbers hold at both. At 73a2a9a (after lab PRs 66-68) every job in quality.yml gained `timeout-minutes` and the e2e timing comment changed; the quality.yml rows below give the lines and wording at 73a2a9a.

| File | Claim in the draft | What it says |
|---|---|---|
| .github/workflows/quality.yml lines 33-41 | Concurrency group by ref on PRs, by run id on main, cancel in progress | "# Agents push often: on a PR, a new push cancels the PR's older run." / `group: quality-${{ github.ref == 'refs/heads/main' && github.run_id \|\| github.ref }}` / `cancel-in-progress: true` |
| same, lines 208-209 | npm cache through setup-node | `with: { node-version-file: .nvmrc, cache: npm }` |
| same, lines 305-309 | e2e timing and timeout; most time is the browser install; tests take 2-6 s | "14-33 s installing / Chromium and its system libraries, 2-6 s for the tests"; `timeout-minutes: 10` |
| same, `timeout-minutes` on lines 49, 68, 174, 204, 239, 279, 309 and 347 | Every job has a time limit, 2 to 15 minutes, with its measured time in a comment | `timeout-minutes: 5` (changes, PR checks, new packages, smoke), `10` (fast, end to end), `15` (evidence), `2` (gate); for example "3-13 s in CI (36 runs, 2026-12-12 to 13): a checkout and one script" |
| same, lines 338-344 | Single required `gate` job, `if: always()` | "Skipped jobs count as passed; failed or cancelled ones don't." |
| package.json | smoke `--global-timeout=60000` | `"smoke": "playwright test --project=smoke --global-timeout=60000"` |
| scripts/changes.mjs line 4 | Classifies by files, not title | "It looks at the files, never at the PR title" |
| scripts/mutation-changed.mjs lines 15-22 | Mutates only changed source files | `execFileSync('npx', ['stryker', 'run', '--mutate', changed.join(',')], ...)` |

## Job timings

From `gh run view <id> --repo ksycz/quality-golden-path --json jobs` (completedAt minus startedAt), read on 2026-12-13, for five successful `pull_request` runs of quality.yml on 2026-12-13: 49083336807, 49084100712, 49084258491, 49088849962, 49089796587. Cancelled runs 49084071424 and 49084071358 (same branch, 2026-12-13T07:52:37Z) show superseded runs being cancelled.

| Job | Run values (s) | Median |
|---|---|---|
| Which gates apply | 7, 5, 3, 5, 8 | 5 |
| Stage 0 · PR checks | 20, 14, 8, 7, 9 | 9 |
| Stage 0 · New packages | 7, 5, 7, 7, 6 | 7 |
| Stage 1 · Fast | 26, 19, 19, 25, 27 | 25 |
| Evidence | 11, 13, 9, 12, 10 | 11 |
| Stage 2 · Smoke | 13, 23, 19, 13, 17 | 17 |
| Stage 3 · End to end | 58, 29, 32, 36, 35 | 35 |
| gate | 4, 3, 5, 5, 5 | 5 |

In all five runs the step "Mutation testing on changed code" took 0 s: none of the pull requests changed a source file (from `gh api repos/ksycz/quality-golden-path/actions/runs/<id>/jobs`, step started_at and completed_at). Each run's log (`gh run view <id> --log`) has the line "No source files changed: mutation gate not needed".

### Re-check on 2026-12-13, after the PR 64 and PR 65 merges

The latest successful `pull_request` runs that changed source code (three runs from two pull requests), read on 2026-12-13 the same way. Only Evidence is clearly different from the table above.

| Run | Branch | Fast | Evidence (mutation step) | Smoke | End to end | Whole run |
|---|---|---|---|---|---|---|
| 49106335460 | fix/payment-scan-boundaries | 32 | 48 (33) | 21 | 37 | 117 |
| 49108875038 | feat/payment-reference | 26 | 44 (35) | 13 | 25 | 94 |
| 49109286522 | feat/payment-reference | 27 | 42 (30) | 18 | 37 | 102 |

In run 49108875038, Evidence ran 12:22:05 to 12:22:49 UTC and End to end 12:22:20 to 12:22:45, so the gate job (12:22:52) waited for Evidence: it was on the critical path.

The two latest `push` runs on main (49106664390 at 81851dc, 49109787326 at cf64fa3) show the same: Evidence 37 s and 50 s. On main the mutation step compares with `HEAD~1`, the whole merged pull request.
