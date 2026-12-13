# Sources for "How to set up a quality gate in GitHub Actions"

All pages fetched on **2026-12-11**, as Markdown through GitHub Docs' article API (`https://docs.github.com/api/article/body?pathname=...`), so the quotes below are verbatim page text. Each public URL was also opened with redirects followed and returned HTTP 200 (all 17, rechecked the same day). The URL listed is the final one after redirects.

## Outside sources used

| # | URL | Claim in the draft | Supporting text (verbatim) |
|---|---|---|---|
| 1 | https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax | `needs` waits for success; failed or skipped needed jobs skip dependents unless `if` says otherwise; `always()` keeps a job running | "Use `jobs.<job_id>.needs` to identify any jobs that must complete successfully before this job will run." / "If a job fails or is skipped, all jobs that need it are skipped unless the jobs use a conditional expression that causes the job to continue." / "If you would like a job to run even if a job it is dependent on did not succeed, use the `always()` conditional expression in `jobs.<job_id>.if`." |
| 1 | same | Path-filtered workflows leave checks pending | "If a workflow is skipped due to path filtering, [branch filtering], or a [commit message], then checks associated with that workflow will remain in a "Pending" state. A pull request that requires those checks to be successful will be blocked from merging." |
| 1 | same | Jobs run in parallel by default | "A workflow run is made up of one or more `jobs`, which run in parallel by default. To run jobs sequentially, you can define dependencies on other jobs using the `jobs.<job_id>.needs` keyword." |
| 1 | same | `cancel-in-progress` cancels the running run in the group | "To also cancel any currently running job or workflow in the same concurrency group, specify `cancel-in-progress: true`." |
| 1 | same | Unlisted permissions become `none` | "If you specify the access for any of these permissions, all of those that are not specified are set to `none`." |
| 1 | same | `timeout-minutes` default is 360 | "The maximum number of minutes to let a job run before GitHub automatically cancels it. Default: 360" |
| 2 | https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks (redirected from /en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/troubleshooting-required-status-checks) | Required checks must pass on the latest commit | "Required checks must pass on the latest commit SHA. Checks from earlier commits don't satisfy the requirement." |
| 2 | same | success, skipped and neutral count as passing | "Successful check statuses are `success`, `skipped`, and `neutral`." |
| 2 | same | Path-filtered workflow: check pending, blocks merging; advice | Table row: "A workflow is skipped by path filtering, branch filtering, or a commit message" / "Associated checks stay in a "Pending" state and block merging" / "Avoid requiring workflows that can be skipped." |
| 2 | same | A job skipped by an `if` reports Success | Table row: "A job is skipped by a conditional" / "The job reports "Success"" |
| 2 | same | Dependent job of a failed job is skipped and may not block; use `always()` with `needs` | Table row: "A job depends on a failed job" / "The dependent job is skipped and may not block merging" / "Use `always()` with `needs` for required checks that depend on other jobs." |
| 2 | same | Only some events produce checks that count for a PR (e.g. not `workflow_dispatch`) | "For checks created by workflow jobs to be evaluated for a pull request, the workflow run must be triggered by one of these events:" (list: push, pull_request, pull_request_review, pull_request_target, deployment, deployment_status) / "if a workflow is triggered by `workflow_dispatch` on a pull request's head branch, checks reported by its jobs do not appear in the pull request's checks section." |
| 2 | same | Merge queue needs `merge_group` | "If a merge queue requires a GitHub Actions check, trigger the workflow with the `merge_group` event." |
| 2 | same | Example of a path-filtered required workflow blocking a PR | "If `build` is required, the pull request is blocked with "Waiting for status to be reported."" |
| 3 | https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets | Rulesets can name bypass actors | "When you create a ruleset, you can allow certain users to bypass the rules in the ruleset." |
| 3 | same | Rulesets and branch protection work together | "They work alongside each other, and all applicable rules are enforced." |
| 3 | same | Rulesets are more flexible ("more flexible" wording) and their advantages | "Multiple rulesets can apply to the same branch at the same time, while only one branch protection rule applies." / "You can change a ruleset's enforcement status without deleting the ruleset." / "Anyone with read access to a repository can view its active rulesets." |
| 4 | https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets | Require a PR | "You can require that all changes to the target branch be associated with a pull request." |
| 4 | same | Code owner review; any one owner is enough | "If you do, any pull request that modifies content with a code owner must be approved by that code owner before the pull request can be merged into the protected branch. Note that if code has multiple owners, an approval from *any* of the code owners will be sufficient to meet this requirement." |
| 4 | same | Dismiss stale approvals / approval of the most recent push | "you can choose to dismiss stale pull request approvals when commits are pushed that affect the diff in the pull request." / "Optionally, you can require an approval from someone other than the last person to push to a branch before a pull request can be merged." |
| 4 | same | Required status checks; expected source app | "After enabling required status checks, all required status checks must pass before collaborators can merge changes into the branch or tag." / "Any person or integration with write permissions to a repository can set the state of any status check in the repository, but in some cases you may only want to accept a status check from a specific GitHub App." |
| 4 | same | Strict vs loose; strict is the default; loose can fail after merge | "**Strict** ... The topic branch **must** be up to date with the base branch before merging. ... This is the default behavior for required status checks." / "**Loose** ... Status checks may fail after you merge your branch if there are incompatible changes with the base branch." |
| 4 | same | Block force pushes | "You can prevent users from force pushing to the targeted branches or tags. This rule is enabled by default." |
| 4 | same | Restrict deletions | "If selected, only users with bypass permissions can delete branches or tags whose name matches the pattern you specify. This rule is selected by default." |
| 5 | https://docs.github.com/en/actions/reference/workflows-and-actions/contexts | `needs.<job_id>.result` values | "The result of a job that the current job depends on. Possible values are `success`, `failure`, `cancelled`, or `skipped`." |
| 9 | https://docs.github.com/en/actions/reference/workflows-and-actions/expressions | `always()` warning and `!cancelled()` alternative | "Avoid using `always` for any task that could suffer from a critical failure, for example: getting sources, otherwise the workflow may hang until it times out. If you want to run a job or step regardless of its success or failure, use the recommended alternative: `if: ${{ !cancelled() }}`" |
| 6 | https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows | `pull_request` runs in the merge commit's context; `pull_request_target` runs in the base default branch's context; avoid it for building PR code | "This event runs in the context of the default branch of the base repository, rather than in the context of the merge commit, as the `pull_request` event does." / "Avoid using this event if you need to build or run code from the pull request." |
| 6 | same | Default `pull_request` activity types leave out `edited` (traps table) | "By default, a workflow only runs when a `pull_request` event's activity type is `opened`, `synchronize`, or `reopened`." |
| 6 | same | Fork PRs: no secrets, read-only token | "With the exception of `GITHUB_TOKEN`, secrets are not passed to the runner when a workflow is triggered from a forked repository. The `GITHUB_TOKEN` has read-only permissions in pull requests from forked repositories." |
| 6 | same | (Writer's inference, stated as such in the draft's wording "runs in the context of the PR's merge commit") A PR's own edits to the workflow and scripts are what run | Based on the quote above: `pull_request` runs "in the context of the merge commit". No page states the inference in one sentence. |
| 7 | https://docs.github.com/en/actions/reference/security/secure-use | Read-only default token, raise per job | "It's good security practice to set the default permission for the `GITHUB_TOKEN` to read access only for repository contents. The permissions can then be increased, as required, for individual jobs within the workflow file." |
| 7 | same | Intermediate env var for untrusted input | "For inline scripts, the preferred approach to handling untrusted input is to set the value of the expression to an intermediate environment variable." |
| 7 | same | `pull_request_target` risks | "The `pull_request_target` and `workflow_run` workflow triggers, when used with the checkout of an untrusted pull request, expose the repository to security compromises. These workflows are privileged ... and may have repository write access and access to referenced secrets." |
| 7 | same | Lockfile is the strongest measure; SHA pinning for repos without one; tags can be moved | "The best measure is to **lock your workflow dependencies** with a lockfile." / "This is the strongest protection available, and supersedes SHA pinning for repositories that adopt it." / "For repositories that **cannot** adopt a lockfile, you can: * **Pin actions to a full-length commit SHA**" / "a tag can be moved or deleted if a bad actor gains access to the repository storing the action." |
| 8 | https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches | Classic protection: admins bypass by default; setting to stop it | "By default, the restrictions of a branch protection rule do not apply to people with admin permissions to the repository or custom roles with the "bypass branch protections" permission in a repository." / heading "Do not allow bypassing the above settings" |
| 8 | same | Expected source of a status check | "When you add a required status check, you can select an app that has recently set this check as the expected source of status updates. If the status is set by any other person or integration, merging won't be allowed." |
| 10 | https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency | Per-ref group cancels the previous run on a new push | "using a dynamic expression such as `concurrency: ci-${{ github.ref }}` in your workflow means that the workflow or job would be part of a concurrency group named `ci-` followed by the reference of the branch or tag that triggered the workflow. In this example, if a new commit is pushed to the main branch while a previous run is still in progress, the previous run will be cancelled and the new one will start" |
| 11 | https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching | setup-* actions handle the cache | "If you are caching the package managers listed below, using their respective setup-\* actions requires minimal configuration and will create and restore dependency caches for you." (table row: npm, Yarn, pnpm → setup-node) |
| 11 | same | PR caches are scoped to the merge ref; PRs can restore base-branch caches | "When a cache is created by a workflow run triggered on a pull request, the cache is created for the merge ref (`refs/pull/.../merge`). Because of this, the cache will have a limited scope and can only be restored by re-runs of the pull request." / "If a workflow run is triggered for a pull request, it can also restore caches created in the base branch" |
| 11 | same | 7-day eviction | "GitHub will remove any cache entries that have not been accessed in over 7 days." |
| 12 | https://docs.github.com/en/actions/tutorials/authenticate-with-github_token | Least access for the token | "As a good security practice, you should grant the `GITHUB_TOKEN` the least required access." |
| 13 | https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles | What a lockfile does; tags can move | "A lockfile pins every action your workflows depend on to a verified commit, so the code you reviewed is the code that runs." / "Tags and branches can move." / "including transitive dependencies" |
| 14 | https://docs.github.com/en/actions/concepts/security/script-injections | Expressions are substituted before the shell runs; example title | "Before the shell script is run, the expressions inside `${{ }}` are evaluated and then substituted with the resulting values, which can make it vulnerable to shell command injection." / "the attacker could create a pull request with a title of `a"; ls $GITHUB_WORKSPACE"`" |
| 14 | same | PR title and body are untrusted | "These contexts typically end with `body`, `default_branch`, `email`, `head_ref`, `label`, `message`, `name`, `page_name`,`ref`, and `title`. For example: `github.event.issue.title`, or `github.event.pull_request.body`." |
| 15 | https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners | File locations; base-branch version is used | "create a new file called `CODEOWNERS` in the `.github/`, root, or `docs/` directory of the repository" / "pull requests use the version of `CODEOWNERS` from the base branch of the pull request." |
| 15 | same | Own CODEOWNERS itself, e.g. via `/.github/` | "To protect a repository fully against unauthorized changes, you also need to define an owner for the CODEOWNERS file itself. The most secure method is to define a CODEOWNERS file in the `.github` directory of the repository and define the repository owner as the owner of either the CODEOWNERS file (`/.github/CODEOWNERS @owner_username`) or the whole directory (`/.github/ @owner_username`)." |
| 16 | https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands | Job summaries | "Job summaries support GitHub flavored Markdown, and you can add your Markdown content for a step to the `GITHUB_STEP_SUMMARY` environment file." / "When a job finishes, the summaries for all steps in a job are grouped together into a single job summary and are shown on the workflow run summary page." |
| 17 | https://docs.github.com/en/actions/tutorials/store-and-share-data | `retention-days` on upload-artifact | "you can use `retention-days` with the `upload-artifact` action." / "The `retention-days` value cannot exceed the retention limit set by the repository, organization, or enterprise." |

Also checked, not a web page: `gh api /apps/github-actions` returns id `15368`, name "GitHub Actions". This backs the draft's note that `integration_id` 15368 in the lab's ruleset is the GitHub Actions app.

## Worked example (owner's repo)

`ksycz/quality-golden-path` at `58800eb47122fd2a9223253b690dcdb5f546a639`, read with `gh api "repos/ksycz/quality-golden-path/contents/<path>?ref=58800eb..." -H "Accept: application/vnd.github.raw"` on 2026-12-11.

| File | Lines used | What the draft says about them |
|---|---|---|
| `.github/workflows/quality.yml` | 12-18 | Triggers: `pull_request` (with `edited`) and `push` to `main` |
| same | 20-22 | `permissions: contents: read` |
| same | 29-32 | `concurrency` per ref, `cancel-in-progress: true` |
| same | 35-50 | `changes` job |
| same | 52-58 | PR checks job (id `cheap`, named "Cheap checks" at this commit): no `needs`, runs on every change |
| same | 59-69, 72-97 | PR title and body passed via `env`; the body is read for waivers (size, removed tests, new packages) |
| same | 104-111 | Stage 1 `needs: changes`, `if: needs.changes.outputs.code == 'true'` |
| same | 114-120 | SHA-pinned `actions/checkout` and `actions/setup-node` with `cache: npm`; `npm ci --ignore-scripts` |
| same | 139-145, 164-170 (and 144, 169, 193) | Stages 2-4 all `needs: [changes, fast]`, so they run in parallel |
| same | 208-218 | `upload-artifact` on `failure()`, 14 days |
| same | 224-231 | `gate` job: all six `needs`, `if: always()`, comment on the load-bearing name |
| same | 234-247 | Job results through `env` |
| same | 249-271 | Summary table to `$GITHUB_STEP_SUMMARY` |
| same | 272-279 | Fail on `failure` or `cancelled`, pass on `skipped` |
| `.github/rulesets/main.json` | 1-29 | Team version; line 2 says it enforces nothing and the live ruleset uses 0 approvals and no code-owner review; line 24 loose checks; line 25 required check + integration id |
| `.github/CODEOWNERS` | 1-9 | `/.github/`, `/scripts/`, root `/quality.yml` (thresholds file), `AGENTS.md`, `CLAUDE.md` owned |
| `scripts/changes.mjs` | 1-24 | Files, never title (line 4); policy files always code (line 10); no files means run all (lines 16-18) |
| `scripts/ci-summary.mjs` | 1-8, 44-45 | Writes job summary section and job output |
| `README.md` | 110 | "Stages 2 to 4 run in parallel after Stage 1. A full run takes about a minute." |

**Built at the pinned commit:** everything in the table above, the live ruleset with the single required check.
**Built at `73a2a9ac` (lab PR 66):** `timeout-minutes` on every job in `quality.yml` (lines 49, 68, 174, 204, 239, 279, 309, 347: 5, 5, 5, 10, 15, 5, 10 and 2 minutes). Re-checked 2026-12-13. The waiver lines now count only when the named login is a user in the base branch's `.github/CODEOWNERS` with an approving review (`scripts/review-approval.mjs` lines 57-60, 84-92). In-text line numbers on the page (lines 55, 63, 64-74, 164-171, 97-157, 187-192, 212, 235, 273, 302, 339-340, 351-364) are at `73a2a9ac`.
**Not built at the pinned commit:** an `actions/cache` step, a workflow dependency lockfile, a merge queue, code-owner review in the live ruleset.

Second example: this site's own `.github/workflows/ci.yml` (working tree, 2026-12-11): lines 6-14 (`permissions`, `concurrency`, `timeout-minutes: 20`), 19-28 (setup-node cache and `actions/cache`), 36-41 (artifact on failure, 7 days).

## Dropped or not used

| Source or claim | Why |
|---|---|
| "Securely using pull_request_target" (docs.github.com/en/actions/reference/security/securely-using-pull_request_target) | Linked from the secure-use page but not fetched; the draft's `pull_request_target` claims are covered by [6] and [7]. |
| GitHub Security Lab, "Preventing pwn requests" | Not fetched; not needed for the claims made. |
| Claim that a renamed required job blocks merging | No page says this in one sentence. The draft states it as following from how required checks work and points to the lab's comment (quality.yml lines 225-227). |
| Recommending `!cancelled()` instead of `always()` for the summary job | The expressions page suggests it in general, but no fetched page says how a summary job with `!cancelled()` behaves as a required check when a run is cancelled. Left as an open question, not a recommendation. |
| `persist-credentials: false` and `npm ci --ignore-scripts` as general best practice | No fetched GitHub source states them. The draft describes them only as what the lab does. |
| A non-GitHub source | None added: GitHub's own docs cover every claim, and the brief asks for an outside source only if it adds something. |
