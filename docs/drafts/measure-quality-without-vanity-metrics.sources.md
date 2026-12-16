# Sources for "Measure quality without vanity metrics"

Every source was fetched on **2026-12-16**. The ISTQB Glossary page is a JavaScript app, so it was opened in a browser and the text read from the page. Other pages were fetched with `curl`, converted to text, and searched for each quote. Quotes are short and exact, except that curly quotation marks and apostrophes may be shown as straight ones.

The page is the how-to for `quality-metrics`. It repeats a few of that page's sources. Each one was fetched again for this page.

## ISTQB

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://glossary.istqb.org/en_US/term/escaped-defect | Definition of an escaped defect | "A defect that is not detected by a test activity that is supposed to find it." (Version 2) |

## DORA (dora.dev)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://dora.dev/guides/dora-metrics/ | Change fail rate | "The ratio of deployments that require immediate intervention following a deployment. Likely resulting in a rollback of the changes or a "hotfix" to quickly remediate any issues." |
| same | Time to restore | "Failed deployment recovery time: The time it takes to recover from a deployment that fails and requires immediate intervention." |
| same | A hotfix deployment falls under the rework rate | "Deployment rework rate: The ratio of deployments that are unplanned but happen as a result of an incident in production." |
| same | One application at a time | "These metrics work for any type of technology your organization is delivering, but are best suited for measuring one application or service at a time." |
| same | Don't build a data pipeline first | "Focusing on measurement at the expense of improvement." ... "Instead, it might be better to start with having conversations, taking the DORA Quick Check, or using a source-available or commercial product that comes with pre-built integrations." |
| same | Not the testers' number alone | "Isolating teams with specific metrics can lead to friction and finger-pointing." |
| same | Compare with your own past | "The goal is to improve your team's performance over time, not to compete against other teams or organizations." |
| same | DORA is Google Cloud's programme | "DORA is a program run by Google Cloud." (footer) |
| https://dora.dev/insights/dora-metrics-history/ | The older names, and the 2023 change | "In 2023, DORA made a significant adjustment to the stability metrics. The metric historically known as "mean time to recover (MTTR)" or "time to restore service" was renamed and redefined as failed deployment recovery time." |
| same | Why it changed | "previous definitions did not distinguish between a failure initiated by a software change and a failure caused by external factors, such as a data center outage" |
| https://dora.dev/research/2025/measurement-frameworks/ | A baseline before a big change | "you can use existing measures as a baseline to help identify how a paradigm shift is changing the developer experience" |

The DORA guide lists failed deployment recovery time under throughput and change fail rate under instability. The page doesn't use that grouping.

## Stryker

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://stryker-mutator.io/docs/mutation-testing-elements/mutant-states-and-metrics/ | Mutation score | "Mutation score detected / valid * 100" |
| same | Ignored mutants | "The mutant wasn't tested because it is ignored. Either by user action, or for another reason. This will not count against your mutation score but will show up in reports." |
| https://stryker-mutator.io/docs/stryker-js/configuration/ | JSON reporter's default file | `jsonReporter`: "Default: { fileName: "reports/mutation/mutation.json" }" |
| same | The `break` threshold | "mutation score < break: Error! Stryker will exit with exit code 1, indicating a build failure." |
| https://stryker-mutator.io/docs/General/dashboard/ | A hosted report per version, and a badge | "Supply a mutation score badge" and "Hosts your mutation testing report in the cloud"; "VERSION: the version of the report. This should be filled with the branch name, git tag or git sha" |

## GitHub

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-githubs-form-schema | A required dropdown in an issue form | The page lists `dropdown` ("A dropdown menu.") and shows `validations: required: true` in its example |
| https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/about-issue-and-pull-request-templates | Form answers are text in the issue, not labels | "When a contributor opens an issue using an issue form, the form inputs are converted to a standard markdown issue comment." |
| https://cli.github.com/manual/gh_issue_list | The options in the command | `--label <strings>` "Filter by label"; `--search <query>` "Search issues with query"; `--state <string> (default "open")` "Filter by state: {open|closed|all}"; `--limit <int> (default 30)`; `--json <fields>`; `--jq <expression>` |

The command on the page was run on 2026-12-16 against a public repository (`cli/cli`), with the label `bug` in place of the page's example labels, and with `--jq length`. It returned a list and a count. The date range form `created:2026-11-01..2026-11-30` worked in that run. It is GitHub's search syntax, which the `gh` manual links to and doesn't describe itself.

## Google Testing Blog

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://testing.googleblog.com/2020/08/code-coverage-best-practices.html | Covered doesn't mean checked | "it does not guarantee that the covered lines or branches have been tested correctly, it just guarantees that they have been executed by a test" |
| same | The article recommends a coverage gate | "We should gate deployments that do not meet our code coverage standards." |

## The lab: quality-golden-path at 7fa5d3ff52f3b93c65d6b3ad0a2e966275502714

The files were read from raw.githubusercontent.com at the pinned commit in `data/labs.yaml`.

| File and lines | Claim in the draft | What the file says |
|---|---|---|
| `src/dashboard-metrics.ts`, 71-76 | Escaped defects per 100 releases | `escapedPer100Releases`: "so more releases don't look like worse quality" |
| same, 64-69 | Change failure rate from weekly totals; a steady band of 1 point | `changeFailureRate`, `trend(rate(now), rate(before), 'down', 1)` |
| same, 38-53 | Better, worse or steady | `compare`: "a change of at most `steadyWithin` either way is steady" |
| same, 31 | Four-week windows | `WINDOW_WEEKS = 4` |
| same, 106-115 | Good or lucky as a function | `quadrant` |
| same, 5-19 | No recovery time in the data | The `Week` type has `releases`, `failedReleases`, `tier1Escaped`, `feedbackMinutes`, `risksListed`, `risksCovered`, and no recovery time |
| `tests/dashboard-metrics.test.ts` | "The code is real and has tests" | It has a `describe` for `percent`, `compare`, the change failure rate, escaped defects per 100 releases, feedback time, Risk Coverage and the good or lucky view |
| `dashboard/data.json`, 2 | The numbers are synthetic | "Synthetic data for the demo. It describes no real company, team or person." |
| same, 5 | The mutation gate's start | `{"week": "2026-11-02", "label": "Mutation gate on for Tier 1"}` |
| same, 47-50 | Feedback time got worse | "Feedback time went from about 8.5 to 13.5 minutes after the mutation gate started on 2 November." |
| same, 12-23 | A `diagnostics` block per week | Each week has `diagnostics` with `mutationScore` and five other fields |
| `stryker.config.mjs`, 18-23 | File list, JSON report, bar | `mutate`, `reporters`, `jsonReporter`, `thresholds` with `break: MUTATION_MIN` |
| `README.md`, "Nightly full run" | Pull requests mutate changed files; a nightly run covers everything; results kept 90 days | "On a PR and on `main`, Evidence mutates only the changed files. `.github/workflows/nightly-full.yml` runs every night"; the run artifact "is kept 90 days" |
| `README.md`, Commands | Coverage is a report, not a gate | "A report for reviewers, not a gate" |

### Arithmetic from the lab's synthetic weeks

Worked out by hand from `dashboard/data.json`, and checked against the lab's published `metrics.json` (https://ksycz.github.io/quality-golden-path/metrics.json, fetched 2026-12-16). That file is built from the tip of the lab's `main`, which may be newer than the pinned commit. Its headline numbers matched.

- Last four weeks (2 to 23 November): releases 48 + 50 + 49 + 52 = 199. Failed 4 + 4 + 3 + 4 = 15. Tier 1 escaped 1 + 0 + 0 + 1 = 2.
- Four weeks before (5 to 26 October): releases 44 + 46 + 45 + 47 = 182. Failed 5 + 5 + 4 + 4 = 18. Tier 1 escaped 1 + 1 + 1 + 0 = 3.
- Change failure rate: 15 ÷ 199 = 7.54%, before 18 ÷ 182 = 9.89%.
- Escaped per 100 releases: 2 ÷ 199 × 100 = 1.01, before 3 ÷ 182 × 100 = 1.65.
- Mutation score (a diagnostic): 70 in the week of 26 October, 84 in the week of 23 November.
- The "steady" example, 9.9% to 9.2%, is made up. The change is 0.7, inside the lab's band of 1.

## Author's reasoning and illustrations

Not quoted from a source, and marked that way on the page:

- the description of a vanity metric, and the three questions for spotting one;
- the definition card and its fields;
- the list of what counts as "immediate intervention" (DORA names only a rollback and a hotfix);
- where the clock starts and stops for time to restore (DORA's definition doesn't say);
- the median and the longest value, and listing events when there are few;
- the three conditions for a comparable mutation score trend;
- the table for test counts, coverage and pass rate, apart from the coverage quote;
- the report template;
- the four points on agents, apart from the baseline quote;
- "Check it works, and its limits" and the pitfalls.

Made-up numbers: the deployment list (2 of 5, 22 minutes and 1 hour 45 minutes), and every number in the report template.

## Not verified

- **Nothing was built or run locally.** Node is not installed on the machine used, so the page, the lab snippets' line ranges as rendered, and the end-to-end spec were not run. The line ranges were checked by reading the files at the pinned commit.
- **The Stryker dashboard** was read about, not used.
