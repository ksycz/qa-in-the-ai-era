# Sources for "Quality gates in CircleCI" and its how-to

Every source was fetched on **2026-12-14** with curl, converted to text, and each claim checked with a text search. Quotes are short and exact (spacing normalized from the HTML). Only circleci.com/docs pages, plus one npm docs page and the golden path lab at commit `7fa5d3f`.

## CircleCI configuration

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://circleci.com/docs/reference/configuration-reference/ | Jobs run at the same time unless ordered with `requires` | "Jobs are run concurrently by default, so you must explicitly require any dependencies" |
| same | Filtered-out dependencies are ignored; all filtered means the job doesn't run | "When jobs you list as dependencies do not execute (due to filters, for example), CircleCI ignores them as dependencies for other jobs. But if filters exclude all dependencies of a job, that job doesn't execute either." |
| same | `requires` statuses | "The possible status values are: success , failed , canceled , unauthorized , not_run , and terminal ." |
| same | Approval job holds the workflow; it has no configuration | "An approval type job neither requires nor allows job configuration." / "An approval job only exists as a workflow orchestration device." |
| same | Job types including no-op | "Job type, can be build , release , no-op , or approval ." / "job needs only the type key, and requires no further job configuration" |
| same | Map filters deprecated; expression filters are strings | "ilters are deprecated. Use expression-based job filters instead." / "Branch and tag filters require a map. Expression-based filters require a string." |
| same | Expression filters use pipeline values and parameters | "evaluated against pipeline values and parameters to decide whether a job runs" ; example `filters : pipeline.git.branch != "main" and ...` |
| same | Job-level `branches` key deprecated | "branches N Map This key is deprecated. Use workflows filtering" |
| same | `store_*` run after a failed step, not after cancel or timeout | "store_artifacts , store_test_results , and the when attribute do not run if a cancel request kills the job or the job reaches the runtime timeout limit" |
| same | `teardown` | "Steps to run when the job ends , including on failure, cancellation, or timeout." |
| same | `no_output_timeout` default 10 minutes | "Elapsed time the command can run without output." / "The default is 10 minutes" |
| same | Job runtime limits by plan | "Jobs have a maximum runtime based on pricing plan, as follows: 1 hour (Free). 3 hours (Performance). 5 hours (Scale)." |
| same | No key for a whole job's time limit | Searched the page text: no `max_time` or job-level timeout key; "timeout" only appears for `no_output_timeout`, `teardown` and the runtime limit. |
| same | `parallelism`; `circleci testsuite` on Cloud | "Number of parallel instances of this job to run (default: 1)" / "On CircleCI Cloud, use circleci testsuite to run and split your test suite" |
| same | `setup: true` | "Designates the config.yaml for use of CircleCI's Dynamic Configuration feature." |
| same | Orbs | "# Orbs are shareable packages of configuration." |
| https://circleci.com/docs/guides/orchestrate/workflows/ | Approval jobs; who can approve | "Use an approval job to configure a workflow to wait for manual approval before continuing. Anyone who has push access to the repository can approve the job" |
| https://circleci.com/docs/guides/optimize/caching/ | Caching is manual; npm example | "CircleCI caching is manual." ; example key `node-v1-{{ checksum "package-lock.json" }}` with `paths : - ~/.npm` |
| same | 15 days default and max | "By default, CircleCI stores caches for 15 days, the maximum retention period." |
| https://docs.npmjs.com/cli/v11/commands/npm-ci | `npm ci` removes `node_modules` | "If a node_modules is already present, it will be automatically removed before npm ci begins its install." |
| https://circleci.com/docs/guides/test/collect-test-data/ | JUnit XML; what you get | "CircleCI reads the JUnit XML files that your test runner writes." / "Timing data for test splitting. Test Insights and flaky test detection." |
| https://circleci.com/docs/guides/optimize/artifacts/ | Artifacts 30 days | "By default, artifact storage duration is set to 30 days." / "30 days is also the maximum storage duration you can set." |
| https://circleci.com/docs/guides/optimize/parallelism-faster-jobs/ | Split by name, size, timing; testsuite preferred | "by name, size or by using timing data" / "CircleCI's preferred way to split tests is now circleci testsuite" |
| https://circleci.com/docs/guides/orchestrate/pipeline-variables/ | Pipeline values exist for Bitbucket Cloud | Values table lists "Bitbucket Cloud" for `pipeline.id`, `pipeline.number`, `pipeline.event.name` |

## Contexts, forks, statuses

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://circleci.com/docs/guides/security/contexts/ | What a context is | "Contexts provide a mechanism for securing and sharing environment variables across projects." |
| same | No security groups on Bitbucket | "Bitbucket repositories do not provide an API that allows CircleCI contexts to be restricted. Only github type organizations support security group restrictions" |
| same | All restriction types must pass | "Security groups, project restrictions, and expression restrictions combine with logical AND." |
| same | Expression restriction example on main | `pipeline.git.branch == "main" and not job.ssh.enabled ...`; "You must be an organization administrator to set an expression re[striction]" |
| same | Approval job before a restricted context | "Adding an Approval Job to a workflow gives the option to require manual approval of the use of a restricted context." |
| https://circleci.com/docs/guides/integration/pull-request-build-settings/ | Page covers Bitbucket Cloud | "Version control: GitHub, GitHub Enterprise Server, GitLab, Bitbucket Cloud, Cursor Origin, Forgejo" |
| same | Fork features only for OAuth organizations | "This feature is supported for orgs that use OAuth authentication." / "bitbucket/<your-org-name> or bb/<your-org-name>" |
| same | Forks not built by default | "By default, CircleCI does not build PRs from forked repositories." |
| same | Secrets hidden from fork builds | "By default, CircleCI does not pass secrets to builds from forked PRs for open source projects and hides four types of configuration data" |
| same | Only build pull requests; default branch always built | "Enable the Only build pull requests option." / "CircleCI will always build all commits from your project's default branch and tags regardless of any setting." |
| https://circleci.com/docs/guides/integration/status-updates/ | One status per job, for Bitbucket | "Commit status updates are the default way CircleCI reports pipeline status to GitHub and Bitbucket. CircleCI reports one commit status for each job." |
| same | Status names | "Format: ci/circleci: <job_name>" / "Approval jobs and no-op jobs display using the following format: Format: ci/circleci: <workflow_name>/<job_name>" |

## Dynamic configuration and auto-cancel

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://circleci.com/docs/guides/orchestrate/dynamic-config/ | Setting and `setup: true` | "Enable dynamic config using setup workflows" / "Add the key setup: true to the top level of your parent configuration file" |
| same | Constraints | "The setup configuration must only allow one workflow to run in each pipeline." / "A pipeline can only be continued within six hours of its creation." / "Rather than rerun a setup workflow you can trigger a new pipeline." |
| https://circleci.com/docs/guides/orchestrate/using-dynamic-configuration/ | Path-filtering orb mapping | "<regex path-to-test> <parameter-to-set> <value-of-pipeline-parameter>" |
| https://circleci.com/docs/guides/orchestrate/skip-build/ | Auto-cancel | "have pipelines and workflows on non-default branches cancelled when a newer build is triggered on that same branch" |
| https://circleci.com/docs/guides/toolkit/circleci-cli/ | Validate command | "Validate your CircleCI config file: circleci config validate" |

## Lab

| File | Claim | Lines at `7fa5d3f` |
|---|---|---|
| `.github/workflows/quality.yml` | Evidence and Smoke need `fast`; E2E needs `smoke` | 235, 273, 302 |
| same | Evidence runs for code changes on `main` too | 236 (`if` on `code` only) |
| same | Tests capped by `--global-timeout` | comments 276-278, 305-308 |
