# Sources for "Write the team's rules for agents"

Every external source was fetched on **2026-12-18** with `curl`, converted to text, and searched for each quote. Quotes are short and exact, except that curly quotation marks and apostrophes may be shown as straight ones.

## External sources

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners | Code owners are asked for review | "Code owners are automatically requested for review when someone opens a pull request that modifies code that they own." |
| https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets | Required approvals | "Repository administrators or custom roles with the "edit repository rules" permission can require that all pull requests receive a specific number of approving reviews before someone merges the pull request into a protected branch." |
| same | Code owner review | "any pull request that modifies content with a code owner must be approved by that code owner before the pull request can be merged into the protected branch" |
| same | Approval of the last push | "you can require an approval from someone other than the last person to push to a branch before a pull request can be merged" |
| same | A push after approval removes it (step 8) | "you can choose to dismiss stale pull request approvals when commits are pushed that affect the diff in the pull request" |
| https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets | Bypass list | "When you create a ruleset, you can allow certain users to bypass the rules in the ruleset." |
| https://code.claude.com/docs/en/settings-reference#attribution | The commit trailer is on by default and is a setting | "Commits get a git trailer such as `Co-Authored-By` by default; pull request descriptions get plain text." |
| https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews | Authors can't approve their own pull requests | "Pull request authors cannot approve their own pull requests." |

The page maps the JSON keys `required_approving_review_count`, `require_code_owner_review` and `require_last_push_approval` to the three settings above by their names. GitHub's REST reference for these keys was not opened.

## The lab

All from https://github.com/ksycz/quality-golden-path at commit `ebdbc868dedb5e22c8f6030efa0d84f66e0f9bd8`, the commit pinned in `data/labs.yaml`. Read in a local clone at that commit. The page shows them through `LabSnippet`.

| File and lines | What the page uses it for |
|---|---|
| `docs/learning/claude-code-hooks.md`, lines 29-35 | "Block or ask": the three ask rules, what each asks before, and what runs freely |
| `.github/CODEOWNERS`, lines 15-22 | `.github/`, `AGENTS.md`, `CLAUDE.md`, `.claude/` and `requirements/` have an owner; the comments about the agent's guardrails and the product owner |
| `AGENTS.md`, lines 42-48 | The "Pull requests" section; line 48: "The person who ran the agent is the PR's author and does not approve it." |
| `.github/rulesets/main.json`, lines 11-20 | The pull request rule of the team ruleset: one approval, code owner review, approval of the last push, stale reviews dismissed |
| `.github/rulesets/main.json`, lines 2 and 6 | The comment that the live demo uses 0 approvals; `"bypass_actors": []` (in the prose, not shown) |
| `.github/pull_request_template.md`, line 34 | "Agent-written: yes / no, and who ran it" |
| `docs/learning/claude-code-hooks.md`, lines 53-54 | The two commands that try the guard by hand: one blocked with exit code 2, one that asks |
| `.claude/hooks/command-guard.ts`, lines 221 and 275 | The guard blocks a push to `main` and `gh pr merge` (in the prose and the step 6 table) |
| `.claude/settings.json`, lines 3-6 | The permission rule on `requirements/` (step 6 table) |
| git history | The trailer `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` ends 189 commit messages at the pinned commit |

The two commands in step 8 were not run for this draft. The lab's own tests run the hook the same way.

## Policy, not fact

Steps 4 and 5 are marked on the page as policy. The lab's sentence, ruleset and template line are shown as one team's choice. The questions at the end of step 4 are the author's.

## Author's reasoning and illustrations

Not quoted from a source, and marked that way on the page:

- the list of actions in step 1 (made up);
- "write the look-alike that must stay free next to each rule" and "keep never short";
- naming a group per code owner line;
- the three things to decide about marking, and the suggested check on the template line (the lab doesn't have it);
- the order server, tool, instruction file in step 6, and the table there (the rows use the lab's rules; the table is an illustration);
- the one-page rules in step 7 (the team, the stand-in rule and the quarterly review are made up);
- step 8's method and step 9;
- the lists under "Check it works, and its limits" and "Pitfalls".

## Not verified

- **Whether these steps help a real team.** Nothing was measured.
- **GitHub's settings screens.** The docs were read. No ruleset was created or changed, and the four server checks in step 8 were not tried in a repository.
- **"Held by the server when that person is the author"** in step 6 follows from GitHub's author rule. It was not tried.
- **A hook reaches every clone.** The page says a hook holds "on the machines that have the repository's settings". Personal settings and other agent tools were not tested.
- **Other hosts and other agent tools** were not checked.
