# Sources for "Quality gates in Bitbucket Cloud" and "Set up merge checks in Bitbucket Cloud"

Every source was fetched on **2026-12-14**. Each claim was checked against the page text (curl, then a text search). Where a page renders with JavaScript, it was read in a browser instead; those rows say so. Quotes are exact.

One source is outside the usual source rules: the Atlassian blog post on app passwords. The site owner approved it for one claim only, the date app passwords were switched off.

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
| same | Reset requested changes (all plans) | "Reset requested changes when the source branch is modified" / "Automatically resets any ‘Changes requested’ statuses when the source branch is modified." |
| same | Automatic merge when builds pass (all plans) | "Allow automatic merge when builds pass" / "you will be able select Merge while the build is running instead of waiting for the build to be complete. The merge will then happen as soon as the build is successful but will be blocked if the build fails." |
| same | Full name of the Premium keep-approvals setting | "Keep approvals if there is no change to the diff in the pull request" |
| https://www.atlassian.com/software/bitbucket/pricing | Plan names | "Free, Standard, and Premium plan details" |
| same | Enforced merge checks are Premium | "the Premium plan includes enforced merge checks, IP allowlisting, deployment permissions, and required two-step verification" |
| same (read in a browser; the comparison table renders with JavaScript) | "Merge checks" on every plan | Row "Merge checks": a check mark under Free, Standard and Premium. Row text: "Merge checks let you recommend certain conditions on pull request merges are met for individual branches." |
| same (read in a browser) | "Enforced merge checks" on Premium only | Row "Enforced merge checks": no mark under Free or Standard, a check mark under Premium. Row text: "Enforced merge checks let you require certain conditions are met on pull request merges" |
| same (read in a browser) | No plan row for branch permissions (an observation, not a quote) | The comparison table has no row for branch permissions or branch restrictions. The plan limit it shows is on merge checks. |
| https://support.atlassian.com/bitbucket-cloud/docs/check-build-status-in-a-pull-request/ | Premium can block on build status | "If your workspace has a Premium plan, repository admins can prevent pull requests from merging based on build status." |
| same | The Builds panel in the pull request | "Check build statuses in the Builds panel on the right sidebar." |

## Branch permissions, levels, bypass

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://support.atlassian.com/bitbucket-cloud/docs/use-branch-permissions/ | Control write and merge per branch or pattern | "Closely control which users or groups can write or merge to any branch." |
| same | Overlapping restrictions both apply | "then both permissions (main & *) would be applied to the main branch" |
| same | Named lists add up | Overlap table, row with `*` = Alana and `main` = Harvey: "Both Alana and Harvey have access" |
| same | An empty list doesn't cancel a named list | Overlap table, row with `*` = Alana and `main` = no users or groups: "Only Alana has access" |
| same | A named list beats Everybody | Overlap table, rows with Everybody and Alana: "Only Alana has access" |
| same | Some current pages still say merge checks are Premium (contradicts the merge check page and the pricing table) | "Merge checks are a Premium feature for Bitbucket Cloud." |
| same | Branch types with the branching model | "you can configure permissions for all branches of a specific type" |
| https://support.atlassian.com/bitbucket-cloud/kb/merge-checks-comparison-between-bitbucket-server-vs-bitbucket-cloud/ | Deletion and history rewrite settings | "Allow deleting this branch"; "Allow rewriting branch history" |
| same | No all-approvers check; default reviewers workaround | "an equivalent for \"all-approvers-merge-check\" is currently not available on Bitbucket Cloud" |
| https://support.atlassian.com/bitbucket-cloud/kb/why-a-pull-request-is-merged-despite-failing-the-merge-checks/ | A local merge pushed to the branch skips checks | "the pull request associated is automatically marked as \"MERGED\" bypassing merge checks" |
| same | Fix: restrict direct push | "you can restrict direct push to the branch by creating a branch restriction rule" |
| https://support.atlassian.com/bitbucket-cloud/docs/configure-a-projects-branch-restrictions/ | Project restrictions apply to all repositories | "all the branch restrictions set within a project are enforced on every repository within that project" |
| same | The same overlap table on the project page | "Branch permissions overlap" section; row with `*` = Alana and `main` = Harvey: "Both Alana and Harvey have access" |
| same | Same contradicting sentence on a current page | "Merge checks are a Premium feature for Bitbucket Cloud." |
| https://support.atlassian.com/bitbucket-cloud/kb/cannot-override-project-level-merge-check-at-repository-level/ | A repository can't relax a project rule; for merge checks the stricter value applies | "merge checks and branch restrictions are not hierarchical; rather, they apply whichever is the most restrictive" |
| same | Example: a project build check of 1 still applies | "having 1 successful build is more restrictive than having no builds and hence, the check will still apply despite disabling this check at the repository level" |
| same | How restrictiveness of user lists is evaluated | The sentence "More details on how the restrictiveness of a check is evaluated can be can be found in our documentation" links to configure-a-projects-branch-restrictions/#Branch-permissions-overlap, the overlap table above |
| https://support.atlassian.com/bitbucket-cloud/docs/configure-a-projects-branching-model/ | Branching model defines development and production branches | "You can also define which branches are your development and production branches" |
| same | Development and production are branch types | "In Bitbucket, the prefix can be changed for all branches other than development or production." |

## Reviewers and code owners

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://support.atlassian.com/bitbucket-cloud/docs/set-up-and-use-code-owners/ | Location of the file | "adding the .bitbucket/CODEOWNERS file to a repository" |
| same | Code owners suggest reviewers | "will automatically add suggested reviewers based on the logic you've provided" |
| same | Read from the destination branch | "Your code owners configuration is always read from the destination branch of a pull request." |
| https://support.atlassian.com/bitbucket-cloud/docs/use-pull-requests-for-code-review/ | Default reviewers and code owners are added together | "Reviewers added via Default reviewers and Code owners are additive" |
| https://support.atlassian.com/bitbucket-cloud/docs/pull-request-and-merge-settings/ | Default reviewers are added automatically | "you can specify reviewers that Bitbucket will automatically add to the pull request" |
| same | Custom merge checks are Forge apps | "Custom merge checks are rules and conditions written as Forge apps" |
| https://support.atlassian.com/bitbucket-cloud/docs/add-default-reviewers-to-a-project/ | Default reviewers per project | "Adding default reviewers to a project allows you to specify reviewers that Bitbucket will automatically add to any pull requests in any repositories in your project, unless otherwise specified in the repository’s settings." |
| https://support.atlassian.com/bitbucket-cloud/docs/set-up-and-use-custom-merge-checks/ | Custom checks can be required on Premium | "If you have a Premium plan, you can tick required which will enforce the check must pass before a pull request can be merged" |
| same | Project-level custom checks need Premium | "If you have a Premium plan, you are able to administer custom checks at the project level" |
| same | Workspace-level custom checks need Premium | "If you have a Premium plan, you are able to administer custom checks at the workspace level" |
| same | No Forge apps on personal workspaces | "Forge apps are not supported on personal workspaces." |
| https://developer.atlassian.com/platform/forge/manifest-reference/modules/bitbucket-merge-check/ | A Forge check can block until its own conditions are met | "The module allows a Forge app to define checks that can prevent pull requests from merging in Bitbucket until the specified conditions have been met." |

## Build statuses

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://support.atlassian.com/bitbucket-cloud/docs/integrate-your-build-system-with-bitbucket-cloud/ | `key` tells statuses apart | "The key that distinguishes the build status from other statuses associated with the same commit." |
| same | States | "the status will be either SUCCESSFUL or FAILED" |
| https://developer.atlassian.com/cloud/bitbucket/rest/api-group-commit-statuses/ | Create a build status; scopes listed | "POST Create a build status for a commit"; scopes: "OAuth 2.0 and Connect app scopes required: repository"; "Forge app and API Token scopes required: read:repository:bitbucket" |
| same (checked with curl and again in a browser) | Posting with an existing key overwrites the status | "If the specified key already exists, the existing status object will be overwritten." |
| same | A status can also be updated in place | "Used to update the current status of a build status object on the specific commit." (PUT, same scopes) |

## Tokens

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://developer.atlassian.com/cloud/bitbucket/rest/intro/ | App passwords deprecated | "App passwords are deprecated. Use API tokens." |
| same | `repository:admin` edits branch permissions | "View and edit branch permissions" (listed under repository:admin) |
| same | `repository:admin` edits default reviewers | "List and edit default reviewers" (listed under repository:admin) |
| same | `repository:admin` is also an access token scope | Repository, project and workspace access token scope lists each include "repository:admin" |
| same | API token name of the admin scope | "admin:repository:bitbucket Allows admin activities on repositories." |
| same | `admin:repository:bitbucket` edits branch restrictions and default reviewers | "view and edit branch restrictions"; "edit default reviewers" (listed under admin:repository:bitbucket) |
| https://support.atlassian.com/bitbucket-cloud/docs/api-tokens/ | API tokens are user-based, scoped, can be limited to a workspace, replace app passwords | "API tokens are user-based tokens"; "They can be further scoped to a particular Bitbucket Cloud workspace."; "They are the long term replacement for App passwords." |
| https://support.atlassian.com/bitbucket-cloud/docs/access-tokens/ | Access tokens tied to repository, project or workspace | "Access tokens are tied to a repository, project, or workspace (rather than a user)" |
| same | Project and workspace tokens are Premium | "Workspace and project access tokens are only available to customers with a Premium Bitbucket Cloud account." |
| https://support.atlassian.com/bitbucket-cloud/docs/repository-access-tokens/ | Repository token limited to one repository | "This restricts the token's access to a single repository" |
| https://support.atlassian.com/bitbucket-cloud/docs/repository-access-token-permissions/ | Pull request Write can approve and merge | "Provides access to create, comment, approve, decline, and merge pull requests." (under pull requests, Write) |
| https://www.atlassian.com/blog/bitbucket/bitbucket-cloud-enters-phase-2-of-app-password-deprecation (owner-approved exception) | App passwords disabled on 9 June 2026 | "The final phase will take place on June 9, 2026, when all remaining app passwords will be permanently disabled." |
