# Sources for "Rules for agents in the team: four decisions for a lead"

Every external source was fetched on **2026-12-18** with `curl`, converted to text, and searched for each quote. Quotes are short and exact, except that curly quotation marks and apostrophes may be shown as straight ones. The Claude Code pages were fetched as Markdown by adding `.md` to the URL.

## External sources

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets | One approval assumes two people | "Requiring one approval usually means two people are involved in a change: the person who wrote it and the person who approved it. That assumption doesn't hold when Copilot opens a pull request under its own app identity instead of on behalf of a person" |
| same | An extra approval for pull requests Copilot opens without a person, on by default | "Require an additional approval for unattributed Copilot pull requests is enabled by default, for both new and existing rulesets. When Copilot opens a pull request that isn't attributed to a person, the ruleset requires one more approval than the number you configured." The page marks the feature as public preview. |
| https://code.claude.com/docs/en/permissions | Three kinds of permission rule | "Allow rules let Claude Code use the specified tool without manual approval." "Ask rules prompt for confirmation when Claude tries to use the specified tool." "Deny rules prevent Claude Code from using the specified tool." |
| https://code.claude.com/docs/en/hooks | With nobody to answer, an "ask" is denied | In the table for `permissionDecisionReason`: "For "ask", can be shown to the user in the permission prompt. When Claude Code denies the call in a `-p` run where no one can answer that prompt, Claude reads the reason in the tool result instead." |
| https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners | Code owners are asked for review; approval can be required | "Code owners are automatically requested for review when someone opens a pull request that modifies code that they own." "When someone with admin or owner permissions has enabled required reviews, they also can optionally require approval from a code owner before the author can merge a pull request in the repository." |
| https://csrc.nist.gov/glossary/term/separation_of_duty | Separation of duty | "refers to the principle that no user should be given enough privileges to misuse the system on their own. For example, the person authorizing a paycheck should not also be the one who can prepare them." The glossary gives NIST SP 800-192 as the source. SP 800-192 itself was not opened. |
| https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews | Authors can't approve their own pull requests; the same for the person who assigned Copilot | "Pull request authors cannot approve their own pull requests. You will also not be able to approve a pull request that was raised by GitHub Copilot if it was you who assigned Copilot to the issue to which the pull request relates." |
| https://code.claude.com/docs/en/settings-reference#attribution | Claude Code adds a commit trailer by default; it can be turned off | "Commits get a git trailer such as `Co-Authored-By` by default; pull request descriptions get plain text." "To turn off the commit trailer, pull request text, and session link that Claude Code adds, set `attribution` to `false`." |
| https://docs.github.com/en/pull-requests/committing-changes-to-your-project/creating-and-editing-commits/creating-a-commit-with-multiple-authors | What the trailer does on GitHub | "Add one or more Co-authored-by trailers to a commit message to attribute a commit to multiple authors." |

## The lab

All from https://github.com/ksycz/quality-golden-path at commit `ebdbc868dedb5e22c8f6030efa0d84f66e0f9bd8`, the commit pinned in `data/labs.yaml`. Read in a local clone at that commit. This page quotes the lab in prose and shows no snippets; the how-to shows the files.

| File and lines | What the page uses it for |
|---|---|
| `AGENTS.md`, line 3 | "This repo is a **Tier 1** service: it decides whether money moves." and the bar "applies the same way to people and to every coding agent" |
| `AGENTS.md`, line 44 | "`main` accepts changes only through a PR" |
| `AGENTS.md`, line 48 | "The person who ran the agent is the PR's author and does not approve it." |
| `docs/learning/claude-code-hooks.md`, lines 29-35 | The three ask rules and what runs freely (reading a file, `npm ci`, `npx vitest`, pushing a branch, `gh pr create`) |
| `.claude/hooks/command-guard.ts`, lines 204, 221, 275 | Blocked: `git reset --hard`, a push to `main`, `gh pr merge` with the reason "only a human merges a pull request (AGENTS.md)." |
| `.claude/settings.json`, lines 3-6, and `command-guard.ts`, lines 23-31 | The agent can't change a requirement: deny rules for Edit and Write, and the guard for the shell |
| `.github/CODEOWNERS`, lines 1-24 | The groups in the table under decision 2, and the comment "so an agent can't loosen its own guardrails without a code owner's review" (lines 18-19) |
| `.github/rulesets/main.json`, lines 2, 6, 14-17 | The team version: one approval, code owner review, stale reviews dismissed, approval of the last push, no bypass actors; and the comment that the live demo ruleset uses 0 approvals and no code-owner review |
| `.github/pull_request_template.md`, line 34 | "Agent-written: yes / no, and who ran it" |
| `quality.yml`, line 6 | `tier: 1  # not read by any gate yet`: nothing reads the tier |
| git history | 291 commits reachable from the pinned commit (`git rev-list --count HEAD`); 191 of them have a `Co-Authored-By` line (`git log -i --grep='Co-Authored-By'`), naming Claude Opus 5.5 or Claude Fable 5.2 |

Searched and not found: any script, workflow or test in the lab that reads the "Agent-written" line (`grep -rni "agent-written"` finds only the template). The page says no check reads it.

"Changing code and tests on a branch" is listed under "alone" because no rule in the guard or the settings names it. That is a reading of what is absent, not a line in the lab.

## Policy, not fact

Two sections describe choices, and the page says so in each:

- **Who approves a Tier 1 change.** The six bullets are what the lab's files say. No source is given for "one approval is right" because there is none; the page asks the reader to decide.
- **How an agent-written change is marked.** The two marks are what the lab does. Whether to mark, and where, is the team's choice.

## Author's reasoning and illustrations

Not quoted from a source, and marked that way on the page:

- the opening story (made up);
- the grouping of the lab's rules into one three-level table;
- the three questions for sorting an action (undo, who sees it, does it change the rules);
- "alone doesn't mean unchecked";
- the test for the code owners list: files an agent could change to make its own work look right;
- the three reasons to mark a change, and "treat the mark as information, not as a control";
- the questions the lab leaves open (one approval or two, who may approve);
- the table "Where each rule lives";
- everything under "What changes with AI", "Pitfalls" and "Remember".

## Not verified

- **Whether these rules change outcomes in a real team.** Nothing was measured.
- **That GitHub's author rule stops the person who ran a local agent.** It follows from "Pull request authors cannot approve their own pull requests" when that person opens the pull request under their own account. It was not tried.
- **The Copilot rules.** Read in GitHub's docs only; one is marked public preview and may change.
- **Other agent tools.** The three levels are shown with Claude Code's rule names. Other tools' permission systems were not checked; the page says only that they "use other words".
- **Other hosts.** GitLab and Bitbucket were not checked.
- **The lab's live ruleset.** Its settings on GitHub were not opened. The page relies on the comment in `.github/rulesets/main.json` and on the lab's README (line 148).
- **A mismatch in the lab, for its owner:** the guard's `gh-merge` reason cites `AGENTS.md`, but `AGENTS.md` at the pinned commit has no line saying that only a person merges. The page attributes the sentence to the guard.
