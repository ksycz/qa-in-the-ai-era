# Sources for "Your first quality gate in GitHub Actions"

Every source was fetched on **2026-12-12**, as Markdown through `https://docs.github.com/api/article/body?pathname=...`, and each quote below was found in that text with a search. Quotes are short and exact.

## Workflows and the trigger

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/get-started/understand-github-actions | Workflows are YAML files in `.github/workflows` | "Workflows are defined by a YAML file checked in to your repository"; "Workflows are defined in the `.github/workflows` directory in a repository." |
| https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows | Default `pull_request` activity types | "By default, a workflow only runs when a `pull_request` event's activity type is `opened`, `synchronize`, or `reopened`." |
| same | The run tests the merge commit | "Note that `GITHUB_SHA` for this event is the last merge commit of the pull request merge branch." |
| https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs | Base example (checkout, setup-node, `npm ci`, `npm test`) | Single-version example with `- run: npm ci` and `- run: npm test` |
| same | `npm ci` uses the lock file and doesn't update it | "installs the versions in the `package-lock.json` or `npm-shrinkwrap.json` file and prevents updates to the lock file" |
| https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs | Invalid workflow files cause failed runs | "If `.github/workflows` contains an invalid workflow file, GitHub Actions generates a failed workflow run for every new commit." |

## Permissions and pinning

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/reference/security/secure-use | Read-only contents as the default token permission | "It's good security practice to set the default permission for the `GITHUB_TOKEN` to read access only for repository contents." |
| same | Pin to a full commit SHA | "Pin actions to a full-length commit SHA"; "This helps mitigate the risk of a bad actor adding a backdoor to the action's repository" |
| same | A lockfile comes first; SHA pinning where a lockfile can't be adopted | "The best measure is to **lock your workflow dependencies** with a lockfile." / "For repositories that **cannot** adopt a lockfile, you can: * **Pin actions to a full-length commit SHA**" (as quoted in `quality-gate-github-actions.sources.md`, same page, fetched 2026-12-12) |
| same | Check the SHA is from the action's repo, not a fork | "When selecting a SHA, you should verify it is from the action's repository and not a repository fork." |
| same | Tags can be moved | "a tag can be moved or deleted if a bad actor gains access to the repository storing the action" |
| same | Dependabot can update actions; no alerts for SHA-pinned actions | "You can use Dependabot to ensure that references to actions and reusable workflows used in your repository are kept up to date."; "Dependabot only creates alerts for vulnerable actions that use semantic versioning and will not create alerts for actions pinned to SHA values." |
| https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/find-and-customize-actions | SHAs are immutable; no automatic updates | "SHAs are immutable and therefore more reliable than tags or branches. However, this approach means you will not automatically receive updates for an action" |
| https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax | Unlisted permissions become `none` | "If you specify the access for any of these permissions, all of those that are not specified are set to `none`." |
| same | Without a block, the token has the default permissions | "You can use `permissions` to modify the default permissions granted to the `GITHUB_TOKEN`" |
| same | Job `name` is shown in the UI | "Use `jobs.<job_id>.name` to set a name for the job, which is displayed in the GitHub UI." |
| same | `timeout-minutes` default | "The maximum number of minutes to let a job run before GitHub automatically cancels it. Default: 360" |
| same | Non-zero exit fails the step | "The runner will report the status of the step as fail/succeed based on this exit code." |
| same | Filtered-out workflows leave required checks Pending | "If a workflow is skipped due to path filtering, branch filtering, or a commit message, then checks associated with that workflow will remain in a \"Pending\" state." (link markup removed) |
| https://github.com/actions/checkout/releases | Latest checkout release and SHA | `gh api repos/actions/checkout/releases/latest` gave `v7.0.1`; `gh api repos/actions/checkout/commits/v7.0.1` gave `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| https://github.com/actions/setup-node/releases | Latest setup-node release and SHA | Same lookup: `v7.2.0`, `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` |

## Reading a run

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs | Run results | "you can see whether the result was a success, failure, canceled, or neutral" |
| same | Failed steps expand | "Any failed steps are automatically expanded to display the results." |
| same | Search logs; link to a line | "in the **Search logs** search box, type a search query"; "You can also copy a permalink to a specific line in the log file to share with your team." |
| same | "Set up job" and "Complete job" | "These steps are logged in the workflow run with the names \"Set up job\" and \"Complete job\"." |

## Making the check required

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches | Required checks must pass before merge | "After enabling required status checks, all required status checks must pass before collaborators can merge changes into the protected branch." |
| same | Unique job names | "make sure that job names are unique across all workflows. Using the same job name in multiple workflows can cause ambiguous status check results and block pull requests from being merged." |
| https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets | Rulesets can require status checks; strict and loose | "## Require status checks to pass before merging"; "The topic branch **must** be up to date with the base branch before merging." |
| https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets | Several rulesets per branch; visible with read access | "Multiple rulesets can apply to the same branch at the same time, while only one branch protection rule applies."; "Anyone with read access to a repository can view its active rulesets." |
| https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository | Steps: New ruleset, New branch ruleset, Add a target, Create | "Click **New ruleset**."; "click **New branch ruleset**"; "select **Add a target**"; "To finish creating your ruleset, click **Create**." |
| same | A new ruleset starts as Disabled | "Optionally, to change the default enforcement status, click ... **Disabled**"; "**Disabled:** your ruleset will not be enforced." |
| same | Add a check by name and the plus button | "You can enter the name of each status check you would like to require. To finish adding the status check as a requirement, you must click" (a plus icon) |
| same | Bypass list | "You can grant certain roles, teams, or apps bypass permissions for your ruleset." |
| https://docs.github.com/en/pull-requests/reference/status-checks | A skipped job counts as success | "A job that is skipped will report its status as \"Success\". It will not prevent a pull request from merging, even if it is a required check." |
| https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/troubleshooting-rules | Check name for a workflow job | "**Workflow**: The name format is `<job name>`." |
| https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule | Classic branch rule steps | "Select **Require status checks to pass before merging**."; "In the search field, search for status checks, selecting the checks you want to require." |

## Dropped

- `.../managing-protected-branches/troubleshooting-required-status-checks`: returned 404. Not cited.
- `.../about-status-checks`: same text as the Status checks page. Only the Status checks page is cited.
- A claim that the default `GITHUB_TOKEN` may have write access: not verified in the pages fetched, so the page only says "the default permissions".
