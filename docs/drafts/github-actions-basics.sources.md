# Sources for "GitHub Actions basics" and "Read and write a GitHub Actions workflow"

Every source was fetched on **2026-12-13**, as plain text from GitHub's article API (`https://docs.github.com/api/article/body?pathname=/en/...`), and each claim below was checked against that text with a text search. Quotes are short and exact. Only docs.github.com is cited.

## Workflows, events, jobs and steps

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/get-started/understand-github-actions | Workflows live in `.github/workflows` | "Workflows are defined in the `.github/workflows` directory in a repository." |
| same | Jobs run in parallel by default | "by default, jobs have no dependencies and run in parallel" |
| same | A step is a shell script or an action | "Each step is either a shell script that will be executed, or an **action** that will be run." |
| same | Linux, Windows and macOS runners | "GitHub provides Ubuntu Linux, Microsoft Windows, and macOS runners to run your **workflows**." |
| same | Triggered by events, by hand or on a schedule | "will run when triggered by an event in your repository, or they can be triggered manually, or at a defined schedule" |
| https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows | `schedule` uses cron, runs on the default branch, at most every 5 minutes | "Use POSIX cron syntax"; "Scheduled workflows run on the latest commit on the default branch."; "The shortest interval you can run scheduled workflows is once every 5 minutes." |
| same | `workflow_dispatch` starts a run by hand | "To enable a workflow to be triggered manually, you need to configure the `workflow_dispatch` event." |
| same (`pull_request_target`) | Runs in the base repository's context | "This event runs in the context of the default branch of the base repository, rather than in the context of the merge commit, as the `pull_request` event does." |
| same | That context keeps PR code away from secrets | "This prevents execution of unsafe code from the head of the pull request that could alter your repository or steal any secrets you use in your workflow." |
| same | The warning | "Running untrusted code on the `pull_request_target` trigger may lead to security vulnerabilities. These vulnerabilities include cache poisoning and granting unintended access to write privileges or secrets." |

## Workflow syntax

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax | `timeout-minutes` cancels a job, default 360 (how-to, added 2026-12-13 for the lab's new job timeouts) | "The maximum number of minutes to let a job run before GitHub automatically cancels it. Default: 360" |
| https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax | `needs` waits for success | "Use `jobs.<job_id>.needs` to identify any jobs that must complete successfully before this job will run." |
| same | A failed or skipped need skips the job | "If a job fails or is skipped, all jobs that need it are skipped unless the jobs use a conditional expression that causes the job to continue." |
| same | A matrix runs one job per combination | "A job will run for each possible combination of the variables."; "The workflow will run six jobs, one for each combination of the `os` and `version` variables." |
| same | Without `max-parallel`, as many as runners allow | "By default, GitHub will maximize the number of jobs run in parallel depending on runner availability." |
| same | `cancel-in-progress` | "To also cancel any currently running job or workflow in the same concurrency group, specify `cancel-in-progress: true`." |
| same | `if:` | "You can use the `jobs.<job_id>.if` conditional to prevent a job from running unless a condition is met." |
| same | `read`, `write`, `none`; unlisted permissions become `none` | "you can assign one of the access levels: `read` (if applicable), `write`, or `none`."; "If you specify the access for any of these permissions, all of those that are not specified are set to `none`." |
| https://docs.github.com/en/actions/concepts/workflows-and-actions/concurrency | One pending run per group | "When you limit concurrency, by default only one run can be pending in a concurrency group" (the sentence goes on: "any additional pending runs cancel the previous one.") |
| https://docs.github.com/en/actions/reference/workflows-and-actions/contexts | The `github`, `needs` and `secrets` contexts | Available contexts table: `github` "Information about the workflow run."; sections "`needs` context" and "`secrets` context" |

## Runners

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/reference/runners/github-hosted-runners | `ubuntu-latest`; Arm Linux label `ubuntu-24.04-arm` | Runner tables list `ubuntu-latest` and, under arm64, `ubuntu-24.04-arm` |
| https://docs.github.com/en/actions/concepts/runners/larger-runners | What larger runners add | "More RAM, CPU, and disk space"; "Static IP addresses"; "GPU-powered runners" |
| https://docs.github.com/en/actions/concepts/runners/self-hosted-runners | Definition | "A self-hosted runner is a system that you deploy and manage to execute jobs from GitHub Actions on your own infrastructure." |
| https://docs.github.com/en/actions/reference/security/secure-use | Not on public repos | "self-hosted runners should almost never be used for public repositories on GitHub, because any user can open pull requests against the repository and compromise the environment." |

## Token, permissions, secrets, pinning

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/concepts/security/github_token | One token per job | "At the start of each workflow job, GitHub automatically creates a unique `GITHUB_TOKEN` secret to use in your workflow." |
| same | Limited to the repository; expires | "The token's permissions are limited to the repository that contains your workflow."; "The `GITHUB_TOKEN` expires when the job finishes or after its effective maximum lifetime." |
| https://docs.github.com/en/actions/reference/security/secure-use | Least privilege for the token | "You should therefore make sure that the `GITHUB_TOKEN` is granted the minimum required permissions." |
| same | Pin to a full SHA | "Pin actions to a full-length commit SHA"; "they would need to generate a SHA-1 collision for a valid Git object payload." |
| same | Check the SHA's repository | "you should verify it is from the action's repository and not a repository fork." |
| same | Log redaction is not guaranteed | "Because there are multiple ways a secret value can be transformed, automatic redaction is not guaranteed." |

## Artifacts, caching, reuse

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts | What artifacts are for | "Artifacts allow you to persist data after a job has completed, and share that data with another job in the same workflow." |
| https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching | Cache versus artifacts | "Use caching when you want to reuse files that don't change often between workflow runs"; "Use artifacts when you want to save files produced by a job to use or view after a workflow run has ended" |
| https://docs.github.com/en/actions/concepts/workflows-and-actions/reusing-workflow-configurations | Comparison table | "Called directly within a job, not from a step" / "Run as a step within a job"; "Can contain multiple jobs" / "Does not contain jobs"; "Can use secrets" / "Cannot use secrets" |

## Cost

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/billing/concepts/product-billing/github-actions | Free on standard runners in public repos | "Standard GitHub-hosted runners in public repositories." listed under usage that "remains free" |
| same | Larger runners billed for public repos | "Larger runners are billed for public repositories." |
| same | Included compute is money, per plan | "expressed as a monetary amount, not a fixed number of minutes"; table: GitHub Free $12 USD, Pro $18 USD, Team $18 USD, Enterprise Cloud $300 USD |
| same | Failed runs count | "If you fix the problem and re-run the workflow successfully, the total cost is based on 15 minutes." |
| https://docs.github.com/en/billing/reference/actions-runner-pricing | Per-minute rates | Linux 2-core (x64) $0.006; Windows 2-core (x64) $0.010; macOS 3-core or 4-core $0.062 |
| same | Rounding | "GitHub rounds the minutes and partial minutes each job uses up to the nearest whole minute." |

## Reading a run (how-to)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs | Open a job from the list or the graph | "Under **Jobs** or in the visualization graph, click the job you want to see." |

## Not supported by today's docs

- "Included minutes and multipliers": the billing page no longer uses minute multipliers. It gives included usage as a dollar amount and a per-minute rate per runner. The pages say that instead.
