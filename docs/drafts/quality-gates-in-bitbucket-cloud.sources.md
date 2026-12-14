# Sources for "Quality gates in Bitbucket Cloud" and "Set up merge checks in Bitbucket Cloud"

Every source was fetched on **2026-12-14**. Each claim was checked against the page text (curl, then a text search). Quotes are short and exact.

## Merge checks and plans

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://support.atlassian.com/bitbucket-cloud/docs/suggest-or-require-checks-before-a-merge/ | Without Premium, merge checks warn only | "we'll warn users when they have unresolved merge checks, but they'll still be able to merge" |
| same | Premium setting that blocks | "To prevent users from merging, upgrade to Premium and select Prevent a merge with unresolved merge checks" |
| same | Merge checks and branch permissions work together | "Merge checks work in tandem with branch permissions" |
| same | Author's approval doesn't count | "that approval does not count towards the number of approvals needed for the merge check to pass" |
| same | Build check name | "Minimum number of successful builds for the last commit with no failed builds and no in progress builds" |
| same | Premium-only reset of approvals | "If you're on our Premium plan, you also have access to the following settings." / "Reset approvals when the source branch is modified" |
| same | Workspace admin for custom checks | "You must be a Workspace admin to configure and set up custom merge checks." |
| same | Path to branch restrictions | "select Branch restrictions under Workflow on the left sidebar" |
| https://www.atlassian.com/software/bitbucket/pricing | Plan names | "Free, Standard, and Premium plan details" |
| same | Enforced merge checks are Premium | "the Premium plan includes enforced merge checks, IP allowlisting, deployment permissions, and required two-step verification" |
| https://support.atlassian.com/bitbucket-cloud/docs/check-build-status-in-a-pull-request/ | Premium can block on build status | "If your workspace has a Premium plan, repository admins can prevent pull requests from merging based on build status." |

## Branch permissions, levels, bypass

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://support.atlassian.com/bitbucket-cloud/docs/use-branch-permissions/ | Control write and merge per branch or pattern | "Closely control which users or groups can write or merge to any branch." |
| same | Overlapping restrictions both apply | "then both permissions (main & *) would be applied to the main branch" |
| same | Branch types with the branching model | "you can configure permissions for all branches of a specific type" |
| https://support.atlassian.com/bitbucket-cloud/kb/merge-checks-comparison-between-bitbucket-server-vs-bitbucket-cloud/ | Deletion and history rewrite settings | "Allow deleting this branch"; "Allow rewriting branch history" |
| same | No all-approvers check; default reviewers workaround | "an equivalent for \"all-approvers-merge-check\" is currently not available on Bitbucket Cloud" |
| https://support.atlassian.com/bitbucket-cloud/kb/why-a-pull-request-is-merged-despite-failing-the-merge-checks/ | A local merge pushed to the branch skips checks | "the pull request associated is automatically marked as \"MERGED\" bypassing merge checks" |
| same | Fix: restrict direct push | "you can restrict direct push to the branch by creating a branch restriction rule" |
| https://support.atlassian.com/bitbucket-cloud/docs/configure-a-projects-branch-restrictions/ | Project restrictions apply to all repositories | "all the branch restrictions set within a project are enforced on every repository within that project" |
| https://support.atlassian.com/bitbucket-cloud/kb/cannot-override-project-level-merge-check-at-repository-level/ | Most restrictive wins | "merge checks and branch restrictions are not hierarchical; rather, they apply whichever is the most restrictive" |
| https://support.atlassian.com/bitbucket-cloud/docs/configure-a-projects-branching-model/ | Branching model defines development and production branches | "You can also define which branches are your development and production branches" |

## Reviewers and code owners

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://support.atlassian.com/bitbucket-cloud/docs/set-up-and-use-code-owners/ | Location of the file | "adding the .bitbucket/CODEOWNERS file to a repository" |
| same | Code owners suggest reviewers | "will automatically add suggested reviewers based on the logic you've provided" |
| same | Read from the destination branch | "Your code owners configuration is always read from the destination branch of a pull request." |
| https://support.atlassian.com/bitbucket-cloud/docs/use-pull-requests-for-code-review/ | Default reviewers and code owners are added together | "Reviewers added via Default reviewers and Code owners are additive" |
| https://support.atlassian.com/bitbucket-cloud/docs/pull-request-and-merge-settings/ | Default reviewers are added automatically | "you can specify reviewers that Bitbucket will automatically add to the pull request" |
| same | Custom merge checks are Forge apps | "Custom merge checks are rules and conditions written as Forge apps" |

## Build statuses

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://support.atlassian.com/bitbucket-cloud/docs/integrate-your-build-system-with-bitbucket-cloud/ | `key` tells statuses apart | "The key that distinguishes the build status from other statuses associated with the same commit." |
| same | States | "the status will be either SUCCESSFUL or FAILED" |
| https://developer.atlassian.com/cloud/bitbucket/rest/api-group-commit-statuses/ | Create a build status; scopes listed | "POST Create a build status for a commit"; scopes: "OAuth 2.0 and Connect app scopes required: repository"; "API Token scopes required: read:repository:bitbucket" |

## Tokens

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://developer.atlassian.com/cloud/bitbucket/rest/intro/ | App passwords deprecated | "App passwords are deprecated. Use API tokens." |
| same | `repository:admin` edits branch permissions | "View and edit branch permissions" (listed under repository:admin) |
| https://support.atlassian.com/bitbucket-cloud/docs/api-tokens/ | API tokens are user-based, scoped, can be limited to a workspace, replace app passwords | "API tokens are user-based tokens"; "They can be further scoped to a particular Bitbucket Cloud workspace."; "They are the long term replacement for App passwords." |
| https://support.atlassian.com/bitbucket-cloud/docs/access-tokens/ | Access tokens tied to repository, project or workspace | "Access tokens are tied to a repository, project, or workspace (rather than a user)" |
| same | Project and workspace tokens are Premium | "Workspace and project access tokens are only available to customers with a Premium Bitbucket Cloud account." |
| https://support.atlassian.com/bitbucket-cloud/docs/repository-access-tokens/ | Repository token limited to one repository | "This restricts the token's access to a single repository" |
