# Sources for "Set up review of AI-written tests"

Every source was fetched on **2026-12-18** with `curl`, converted to text, and searched for each quote. Quotes are short and exact, except that curly quotation marks and apostrophes may be shown as straight ones.

## External sources

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository | A template shows up in every pull request | "When you add a pull request template to your repository, project contributors will automatically see the template's contents in the pull request body." |
| https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners | Code owners are asked for review | "Code owners are automatically requested for review when someone opens a pull request that modifies code that they own." |
| same | Approval can be required | "When someone with admin or owner permissions has enabled required reviews, they also can optionally require approval from a code owner before the author can merge a pull request in the repository." |
| https://google.github.io/eng-practices/review/developer/small-cls.html | Small changes get a better review | "Reviewed more thoroughly." |

## The lab

All from https://github.com/ksycz/quality-golden-path at commit `7fa5d3ff52f3b93c65d6b3ad0a2e966275502714`, the commit pinned in `data/labs.yaml`. The files were downloaded at that commit and read. The page shows them through `LabSnippet`.

| File and lines | What the page uses it for |
|---|---|
| `.github/pull_request_template.md`, lines 7-13 | The "Tier 1 only" section: Requirement, Risks touched, Test intent ("which behaviour the new tests prove, and how they would fail") |
| `.github/pull_request_template.md`, lines 28-34 | The checklist: "No test was removed or weakened" and "Agent-written: yes / no, and who ran it" |
| `.claude/skills/writing-tests/SKILL.md`, lines 12-19 | Tests name the requirement and the risk; expected values come from the requirement, "never from running the code or copying its formula" |
| `.github/CODEOWNERS`, lines 6-11 | Tests, end-to-end tests, smoke tests and the two runner configs need a code owner |
| `AGENTS.md`, line 48 | "The person who ran the agent is the PR's author and does not approve it." |
| `AGENTS.md`, line 38 | "Counting can't see a loosened assertion, such as `toBe` changed to `toBeDefined`." Mutation testing catches it when the code also changes; on a tests-only change the code owner's review does |
| `AGENTS.md`, line 25 | "Mutation score on changed code is at least 80%" (in the prose of step 5, not shown as a snippet) |
| `quality.yml`, lines 11-12 | `pr_size_warn: 400` and `pr_size_max: 1000` |

The lab has one maintainer, so every path in its `CODEOWNERS` names the same person. The page says so and tells teams to name a group.

## Author's reasoning and illustrations

Not quoted from a source, and marked that way on the page:

- each template line should need an answer that can be wrong;
- why the runner configuration belongs in the code owners list;
- naming a group as code owner, and its size;
- using a second agent for a first pass, with approval staying with a person;
- the review comment in step 7, with its made-up requirement REQ-REF-4;
- the whole of step 8, the monthly audit, and its made-up results;
- step 9, what to change after an audit;
- the lists under "Check it works, and its limits" and "Pitfalls".

## Not verified

- **Whether these steps improve review in a real team.** Nothing here was measured. The page says so in "Before you start" and in step 8.
- **The monthly audit.** It is a suggestion. No source was found for the sample of ten or for the monthly rhythm, and neither is presented as a standard.
- **GitHub's branch protection screens.** The docs were read; the settings were not changed or tried in a repository for this draft.
- **Other hosts.** GitLab and Bitbucket have their own versions of code owners and templates. They were not checked, and the page uses GitHub only.
- Nothing was built or run locally. Node is not installed on the machine this was written on.
