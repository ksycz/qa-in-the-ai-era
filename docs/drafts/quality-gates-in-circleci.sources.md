# Sources for "Quality gates in CircleCI" and its how-to

Every source was fetched on **2026-12-14** with curl, converted to text, and each claim checked with a text search. Quotes are short and exact (spacing normalized from the HTML). Sources: circleci.com/docs pages, one npm docs page, vitest.dev, playwright.dev, nodejs.org, Docker Hub (image tags only) and the golden path lab at commit `7fa5d3f`. The Bitbucket facts on both pages link to this site's Bitbucket Cloud pages, which have their own sources file.

## CircleCI configuration

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://circleci.com/docs/reference/configuration-reference/ | Jobs run at the same time unless ordered with `requires` | "Jobs are run concurrently by default, so you must explicitly require any dependencies" |
| same | Filtered-out dependencies are ignored; all filtered means the job doesn't run | "When jobs you list as dependencies do not execute (due to filters, for example), CircleCI ignores them as dependencies for other jobs. But if filters exclude all dependencies of a job, that job doesn't execute either." |
| same | `requires` statuses | "The possible status values are: success , failed , canceled , unauthorized , not_run , and terminal ." |
| same | `terminal` matches every end status, like `if: always()` | "cleanup-shorthand : requires : - deploy : terminal # equivalent to [success, failed, canceled, unauthorized, not_run]" |
| same | Approval job holds the workflow; it has no configuration | "An approval type job neither requires nor allows job configuration." / "An approval job only exists as a workflow orchestration device." |
| same | Job types including no-op | "Job type, can be build , release , no-op , or approval ." / "job needs only the type key, and requires no further job configuration" |
| same | Map filters deprecated; expression filters are strings | "Job filters are deprecated. Use expression-based job filters instead." / "Branch and tag filters require a map. Expression-based filters require a string." |
| same | Expression filters use pipeline values and parameters | "evaluated against pipeline values and parameters to decide whether a job runs" ; example `filters : pipeline.git.branch != "main" and ...` |
| same | Job-level `branches` key deprecated | "branches N Map This key is deprecated. Use workflows filtering" |
| same | `store_*` run after a failed step, not after cancel or timeout | "store_artifacts , store_test_results , and the when attribute do not run if a cancel request kills the job or the job reaches the runtime timeout limit" |
| same | `teardown` | "Steps to run when the job ends , including on failure, cancellation, or timeout." |
| same | `teardown` is an attribute of a `run` step | "The teardown attribute attaches a list of steps to a run step." |
| same | Checkout `method`: blobless by default, or full | "Checkout method. Valid options include blobless and full . (default: blobless )" |
| same | A blobless clone can break comparisons | "If a downstream step requires those objects to exist for scanning or comparisons, a blobless clone can cause failures." ; example `- checkout : method : full` |
| same | `no_output_timeout` default 10 minutes | "Elapsed time the command can run without output." / "The default is 10 minutes" |
| same | Job runtime limits by plan | "Jobs have a maximum runtime based on pricing plan, as follows: 1 hour (Free). 3 hours (Performance). 5 hours (Scale)." |
| same | No key for a whole job's time limit | Searched the page text: no `max_time` or job-level timeout key; "timeout" only appears for `no_output_timeout`, `teardown` and the runtime limit. |
| same | `parallelism`; `circleci testsuite` on Cloud | "Number of parallel instances of this job to run (default: 1)" / "On CircleCI Cloud, use circleci testsuite to run and split your test suite" |
| same | `setup: true` | "Designates the config.yaml for use of CircleCI's Dynamic Configuration feature." |
| same | Orbs | "# Orbs are shareable packages of configuration." |
| https://circleci.com/docs/guides/orchestrate/workflows/ | Approval jobs; who can approve | "Use an approval job to configure a workflow to wait for manual approval before continuing. Anyone who has push access to the repository can approve the job" |
| https://circleci.com/docs/guides/optimize/caching/ | Caching is manual; npm example | "CircleCI caching is manual." ; example key `node-v1-{{ checksum "package-lock.json" }}` with `paths : - ~/.npm` |
| same | Fallback key by prefix; most recent match | "CircleCI restores caches in key order, using the most recent matching cache. CircleCI matches keys by prefix" |
| same | A fallback match is a partial restore | "A fallback key match is a partial cache restore" |
| same | Download caches, and npm, are safe to restore partially | "Download caches are safe to restore partially" / "npm (Node) Safe to use partial cache restoration? Yes, with npm 5+." |
| same | 15 days default and max | "By default, CircleCI stores caches for 15 days, the maximum retention period." |
| https://docs.npmjs.com/cli/v11/commands/npm-ci | `npm ci` removes `node_modules` | "If a node_modules is already present, it will be automatically removed before npm ci begins its install." |
| https://circleci.com/docs/guides/test/collect-test-data/ | JUnit XML; what you get | "CircleCI reads the JUnit XML files that your test runner writes." / "Timing data for test splitting. Test Insights and flaky test detection." |
| same | Files in subfolders count; no hidden folder | "It can contain JUnit XML test metadata files directly in the directory, in subdirectories" / "Make sure that your path value is not a hidden folder." |
| https://circleci.com/docs/guides/optimize/artifacts/ | Artifacts 30 days | "By default, artifact storage duration is set to 30 days." / "30 days is also the maximum storage duration you can set." |
| https://circleci.com/docs/guides/optimize/parallelism-faster-jobs/ | Split by name, size, timing; testsuite preferred | "by name, size or by using timing data" / "CircleCI's preferred way to split tests is now circleci testsuite" |
| https://circleci.com/docs/guides/orchestrate/pipeline-variables/ | Pipeline values exist for Bitbucket Cloud | Values table lists "Bitbucket Cloud" for `pipeline.id`, `pipeline.number`, `pipeline.event.name` |
| same | A pull request's base branch is a value only for GitHub App and GitHub Enterprise Server | Row `pipeline.event.github.pull_request.base.ref`, platforms "GitHub App GitHub Enterprise Server": "The name of the base (or target) branch of the pull request." No other row gives a base or target branch. |

## Contexts, forks, statuses

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://circleci.com/docs/guides/security/contexts/ | What a context is | "Contexts provide a mechanism for securing and sharing environment variables across projects." |
| same | No security groups on Bitbucket | "Bitbucket repositories do not provide an API that allows CircleCI contexts to be restricted. Only github type organizations support security group restrictions" |
| same | All restriction types must pass | "Security groups, project restrictions, and expression restrictions combine with logical AND." |
| same | Expression restriction example on main | `pipeline.git.branch == "main" and not job.ssh.enabled ...`; "You must be an organization administrator to set an expression re[striction]" |
| same | Approval job before a restricted context | "Adding an Approval Job to a workflow gives the option to require manual approval of the use of a restricted context." |
| same | Anyone in the project can approve; only a security group checks the approver | "Any member of the project can approve this job, but the deploy job fails as unauthorized if the approver is not part of the restricted context security group." |
| https://circleci.com/docs/guides/integration/pull-request-build-settings/ | Page covers Bitbucket Cloud | "Version control: GitHub, GitHub Enterprise Server, GitLab, Bitbucket Cloud, Cursor Origin, Forgejo" |
| same | Fork features only for OAuth organizations | "This feature is supported for orgs that use OAuth authentication." / "bitbucket/<your-org-name> or bb/<your-org-name>" |
| same | Forks not built by default | "By default, CircleCI does not build PRs from forked repositories." |
| same | Secrets hidden from fork builds, stated for open source projects | "By default, CircleCI does not pass secrets to builds from forked PRs for open source projects and hides four types of configuration data" |
| same | Only build pull requests; default branch always built | "Enable the Only build pull requests option." / "CircleCI will always build all commits from your project's default branch and tags regardless of any setting." |
| https://circleci.com/docs/guides/integration/status-updates/ | One status per job, for Bitbucket | "Commit status updates are the default way CircleCI reports pipeline status to GitHub and Bitbucket. CircleCI reports one commit status for each job." |
| same | Status names | "Format: ci/circleci: <job_name>" / "Approval jobs and no-op jobs display using the following format: Format: ci/circleci: <workflow_name>/<job_name>" |

## Dynamic configuration and auto-cancel

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://circleci.com/docs/guides/orchestrate/dynamic-config/ | On by default for new projects | "Projects created after December 1st 2023 have dynamic config enabled by default." |
| same | Setting and `setup: true` | "Enable dynamic config using setup workflows" / "Add the key setup: true to the top level of your parent configuration file" |
| same | Constraints | "The setup configuration must only allow one workflow to run in each pipeline." / "A pipeline can only be continued within six hours of its creation." / "Rather than rerun a setup workflow you can trigger a new pipeline." |
| https://circleci.com/docs/guides/orchestrate/using-dynamic-configuration/ | Path-filtering orb mapping | "<regex path-to-test> <parameter-to-set> <value-of-pipeline-parameter>" |
| https://circleci.com/docs/guides/orchestrate/skip-build/ | Auto-cancel | "have pipelines and workflows on non-default branches cancelled when a newer build is triggered on that same branch" |
| same | Skip tags | "Add one of the following tags anywhere in the title or body of the latest commit you push: [ci skip] [skip ci]" |
| same | Skip tags in a squashed commit | "If any of the original commit messages contain a skip tag, the resulting pipeline will be skipped." / "Review your squashed commit message before merging." |
| https://circleci.com/docs/guides/toolkit/circleci-cli/ | Validate command | "Validate your CircleCI config file: circleci config validate" |

## Test runners, Node and images

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://vitest.dev/guide/reporters | JUnit reporter; where it writes by default | "JUnit Reporter" / "Outputs a report of the test results in JUnit XML format. By default it is written to .vitest/junit/output.xml ." |
| same | `--outputFile` on the command line | "The json and junit locations can be overridden with the outputFile configuration option in your Vitest configuration file or via CLI." |
| same | Combining reporters on the command line | "You can use multiple reporters simultaneously" ; example `npx vitest --reporter=json --reporter=default` |
| same | Configured reporters replace the defaults | "If you configure your own reporters, the configured list replaces the default list." |
| https://playwright.dev/docs/test-reporters | JUnit reporter; `PLAYWRIGHT_JUNIT_OUTPUT_FILE` | "JUnit reporter produces a JUnit-style xml report." / "PLAYWRIGHT_JUNIT_OUTPUT_FILE outputFile Full path to the output file." |
| same | HTML report opens on failure by default; `PLAYWRIGHT_HTML_OPEN` | "By default, HTML report is opened automatically if some of the tests failed." / "PLAYWRIGHT_HTML_OPEN open When to open the html report in the browser, one of 'always' , 'never' or 'on-failure'" |
| same | HTML report folder | "By default, the report is written into the playwright-report folder" |
| https://playwright.dev/docs/test-cli | `--reporter` takes a comma-separated list and replaces the config's reporters | "--reporter <reporter> Reporter to use, comma-separated" / (`--add-reporter`) "Unlike --reporter , this keeps the configured reporters instead of replacing them." |
| https://playwright.dev/docs/api/class-testconfig | `outputDir` is `test-results` and is cleaned | "Defaults to <package.json-directory>/test-results ." / "This directory is cleaned at the start." |
| https://nodejs.org/api/typescript.html | Node runs `.ts` files by default from v22.18.0 and v23.6.0 | History table: "v23.6.0, v22.18.0 Type stripping is enabled by default." (page is the v26.15.0 docs) |
| https://hub.docker.com/v2/repositories/cimg/node/tags/26.15 | `cimg/node:26.15` exists | HTTP 200 on 2026-12-14; `last_updated` 2026-12-14T10:31:03Z. Same check: `26.15-browsers` 200. |

## Lab

| File | Claim | Lines at `7fa5d3f` |
|---|---|---|
| `.github/workflows/quality.yml` | Evidence and Smoke need `fast`; E2E needs `smoke` | 235, 273, 302 |
| same | Evidence runs for code changes on `main` too | 236 (`if` on `code` only) |
| same | Tests capped by `--global-timeout` | comments 276-278, 305-308 |
| `.nvmrc` | Node 26 | `26` |
| `playwright.config.ts` | Web server runs a `.ts` file; CI reporters github, list, html; `test-results` not changed | `command: 'node src/server.ts'` ; `reporter: process.env.CI ? [['github'], ['list'], ['html', { open: 'never' }]] : 'list'` ; no `outputDir` |
| `vitest.config.ts` | Default reporter, plus github-actions only on GitHub | `reporters: process.env.GITHUB_ACTIONS ? ['default', ['github-actions', ...]] : ['default']` |
| `package.json` | `smoke` script arguments | `"smoke": "playwright test --project=smoke --global-timeout=60000"` |
| same | Pinned runner versions; `engines` | `"@playwright/test": "1.65.1"` ; `"vitest": "5.1.1"` ; `"node": ">=22"` |
| `scripts/e2e.mjs` | Fixed Playwright arguments; skip only off CI | `spawnSync('npx', ['playwright', 'test', '--project=e2e', '--global-timeout=120000'], ...)` ; skips when Chromium is missing `&& !process.env.CI` |
| `.github/workflows/quality.yml` | `fast` waits for `changes` and `packages` | 200 |
| same | `cheap` has no `needs`, so it starts at once | 64-74 (no `needs` key); comment on line 2 |
| same | `packages` reads the PR description | 192 (`PR_BODY`) |
| same | `fast` runs `npm run check:risks` | 219-220 |
| same | Stage 0 runs PR title, description, name guard, payment data, PR size, tests kept, suppressions, gitleaks | 90-162; PR size 108-116, tests kept 117-136, suppressions 137-157, gitleaks action 158-162 |
| same | Exit code 79 treated as a pass | 113, 131, 152: `[ "$code" = 79 ] \|\| exit "$code"` |
| same | Mutation `BASE_REF` from GitHub's base branch | 250 |
| `scripts/pr-size.mjs`, `scripts/test-guard.mjs`, `scripts/suppression-guard.mjs` | Read the waiver from `PR_BODY`; without it, warn (exit 79) instead of fail | e.g. test-guard: `const body = process.env.PR_BODY;` then `if (body !== undefined) { fail(...) }`, else `process.exit(WARN_CODE)`; `WARN_CODE = 79` in `scripts/lib.mjs` |
| `scripts/review-approval.mjs` | Approver checked only on GitHub Actions | `if (env.GITHUB_ACTIONS !== 'true') { return { ok: true, ...` |
| `scripts/secrets-scan.mjs` | Exits with the skip code when gitleaks is missing | `process.exit(SKIP_CODE)` ; `SKIP_CODE = 78` in `scripts/lib.mjs` |
