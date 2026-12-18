# Sources for "Build and read a quality dashboard"

Every source was fetched on **2026-12-18** with `curl`, converted to text, and searched for each quote. Quotes are short and exact, except that curly quotation marks and apostrophes may be shown as straight ones.

The page is a how-to with no pair. `quality-metrics` already has its how-to, `measure-quality-without-vanity-metrics`, and a guide can have only one pair. This page links to both in its text.

## DORA (dora.dev)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://dora.dev/guides/dora-metrics/ | One metric is not enough; pick metrics with tension | "Having one metric to rule them all. Attempting to measure complex systems with the idea that only one metric matters. Teams should identify multiple metrics, including some with a healthy amount of tension between them." |
| same | A metric as a goal gets gamed | "Setting metrics as a goal. Ignoring Goodhart's law and making broad statements like, "Every application must deploy multiple times per day by year's end," increases the likelihood that teams will try to game the metrics." |
| same | Don't rank teams | "Competing. The goal is to improve your team's performance over time, not to compete against other teams or organizations." |

The page calls "setting metrics as a goal" DORA's first pitfall. It is the first item in the guide's "Common pitfalls" list. "DORA, Google Cloud's research programme" is from the same guide's footer: "DORA is a program run by Google Cloud."

## Grafana documentation

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/best-practices/ | A dashboard needs a goal | "What is the goal for this dashboard? (Hint: If the dashboard doesn't have a goal, then ask yourself if you really need the dashboard.)" under the heading "A dashboard should tell a story or answer a question" |
| https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/annotate-visualizations/ | Marking events on a chart | "Annotations provide a way to mark points on a visualization with rich events. They are visualized as vertical lines and icons on all graph panels." |

The older URLs under `/docs/grafana/latest/dashboards/` redirect to these.

## W3C

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html | Colour is not the only way to show a direction | Success Criterion 1.4.1 (Level A): "Color is not used as the only visual means of conveying information, indicating an action, prompting a response, or distinguishing a visual element." The intent names "users with color deficiencies". |

The remark about a black-and-white printout is the author's.

## GitHub Docs

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site | A Pages site is public | "GitHub Pages sites are publicly available on the internet, even if the repository for the site is private (if your plan or organization allows it)." |
| https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site | Publishing with a workflow | "you can write a GitHub Actions workflow to publish your site" |
| https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows | `workflow_run` starts whatever the result was | "A workflow run is triggered regardless of the conclusion of the previous workflow. If you want to run a job or step based on the result of the triggering workflow, you can use a conditional with the github.event.workflow_run.conclusion property." |

The page's quote from the first row leaves out the bracketed part, "(if your plan or organization allows it)". The page doesn't go into which plans allow what, and says only "check who can see the page".

## The lab: quality-golden-path at 7fa5d3ff52f3b93c65d6b3ad0a2e966275502714

The repository was cloned and checked out at the pinned commit in `data/labs.yaml`. Line numbers are from that checkout.

| File and lines | Claim in the draft | What the file says |
|---|---|---|
| `dashboard/render.ts`, 1-2 | One HTML file, no JavaScript; this file only lays out | "one static HTML file with inline styles and SVG charts, no JavaScript" and "this file only lays them out" |
| same, 58-62 | A tile is one entry in a list | The change failure rate entry: `tag`, `name`, `what`, `unit`, `trend`, `rolling`, `counts` |
| same, 57-78 | The four tiles, their groups and what each counts | Tags "Stability" (twice), "Speed", "Strength"; the `what` texts quoted in the page's table |
| same, 8-16 | Six diagnostics per week | The `Diagnostics` interface: `mutationScore`, `flakyRate`, `pipelineMinutes`, `ciCostPerMergeEur`, `openWaivers`, `guideAdoption` |
| same, 121-129 | The five parts of a tile, and the chart | `tile`: tag, name, `what`, value, `counts`, the direction icon and label, "was … in the 4 weeks before", then `lineChart` |
| same, 81-85 | The arrow points at "better" | `DIRECTION`: better ▲, worse ▼, steady ● |
| same, 50-54 | Each chart point is a four-week window | "Window i is the 4 weeks ending in week i; the first full window ends in week 4." |
| same, 95-97 | The chart's scale is fitted to the data | `lo`, `hi`, `pad = (hi - lo) * 0.15`, `y0 = Math.max(0, lo - pad)`, `y1 = hi + pad` |
| same, 101-104 | Each event is a dashed line on every chart | `marks` maps over `events`; the `.event` style has `stroke-dasharray` (line 218) |
| same, 105-107 | Exact values are in the hover text | An SVG `<title>` per point: "4 weeks to …" |
| same, 254 | Every window is also in a table | `<details><summary>Every 4-week window, as a table</summary>` |
| same, 131-136 | Each box has a next step | `BOX`, with `label` and `next` for the four boxes |
| same, 138-166 | Risk Coverage across, escaped defects up, bars drawn with their values | `goodOrLucky`: "% bar" and "per 100 bar" labels |
| same, 169 | The diagnostics table compares two single weeks | `data.weeks.at(-1)!.diagnostics` and `data.weeks.at(-5)!.diagnostics`; headings "4 weeks before" and "Last week" (line 251) |
| same, 179 | A row for a tool that isn't running | "Not running yet: the Advisor starts in Trial in Q3" |
| same, 34 | "n/a" for a missing value | `fixed`: `value === null ? 'n/a' : …` |
| same, 234-235 | Scope line and the synthetic note at the top | `data.scope`, "weeks to …", and `data.note` |
| same, 240-241 | The "What isn't working" box sits under the tiles | `<section class="worse-box">` after the tiles and the axis note |
| same, 244 | "never a ranking" | "The boxes start a conversation; they are never a ranking." |
| same, 249-250 | "Not for leadership" | "Not for leadership. They explain a headline number when it moves." |
| `src/dashboard-metrics.ts`, 64-90 | Good direction and steady band for each tile | `trend(…, 'down', 1)`, `('down', 0.2)`, `('down', 1)`, `('up', 2)` |
| same, 48-50 | A missing value gives "steady" | `if (current === null \|\| previous === null) return 'steady';` |
| same, 14 | What feedback time measures | "Median minutes from PR marked ready for review to evidence ready; draft time doesn't count." |
| `src/risk-coverage.ts`, 1-5 | A risk counts only if its tests kill the mutants | "The risk counts as covered only if the test suite detects at least 80% of those mutants" |
| `dashboard/build.ts`, 8-12 | One build writes the page and `metrics.json` | `renderDashboard(data)` to `index.html`, `exportMetrics(data)` to `metrics.json` |
| `dashboard/export.ts`, 1-3 | Why the JSON export exists | "so a tool that reads this file only plots it and can't disagree with the page"; "for other dashboard tools such as Grafana" |
| `dashboard/data.json`, 2 | The numbers are synthetic | "Synthetic data for the demo. It describes no real company, team or person." |
| same, 3 | Scope | "All Tier 1 services" |
| same, 4-6 | Events are kept in the data file | `{"week": "2026-11-02", "label": "Mutation gate on for Tier 1"}` |
| same, 7-10 | The two bars | `"coveragePercent": 70`, `"escapedPer100": 1` |
| same, 25-46 | The four teams | Fremen 82 / 0.4, Sardaukar 38 / 0.5, Harkonnen 41 / 2.6, Atreides 79 / 2.1 |
| same, 47-50 | What isn't working, and what is next | The two paragraphs summarised in step 7 |
| `tests/dashboard-page.test.ts`, 22-25 | Direction in words, not only colour | `it('says plainly which one got worse, in words and not only in colour', …)` |
| same, 27-30 | The box is always there | `it('always has a filled "What isn't working" box', …)`: the heading and `data.whatIsntWorking[0]` |
| same, 37-40 | The last chart point is the headline number | `it('plots 4-week windows, so the last point of each chart is the number above it', …)` |
| same, 42-46 | The counts are always there | `it('shows the counts behind each rate', …)` |
| `.github/workflows/pages.yml`, 12-17 | Published after the Quality gates workflow on `main` | `workflow_run`, `workflows: [Quality gates]`, `branches: [main]`, `types: [completed]` |
| same, 38-40 | The job checks the result itself | `github.event.workflow_run.conclusion == 'success'` |
| `.github/CODEOWNERS` | Which files need an owner's review | Lists `/risks.yml`, `/tests/`, `/.github/` and others. It has no line for `/dashboard/` or `/src/`. |
| `README.md`, "Built here, and only described" | Nightly Risk Coverage is described, not built | "nightly Risk Coverage (here `npm run risk-coverage` runs by hand …)" under "Described in the strategy, not built here" |
| `dashboard/risk-coverage.ts`, 5-6 | A script works Risk Coverage out from a real mutation run | "The dashboard's numbers are synthetic; this is how a nightly job would compute the real ones." |

### Numbers from the lab's synthetic weeks

The lab's own test, `tests/dashboard-page.test.ts`, asserts most of the tile texts: "7.5% 15 of 199 releases ▲ better · was 9.9%", "1.0 per 100 releases", "13.5 min", "78%", "worse · was 8.5 min in the 4 weeks before", "2 defects in 199 releases", "31 of 40 risks", and three "▲ better".

The rest was worked out from `dashboard/data.json` at the pinned commit with a short Python script, and compared with the lab's published page and `metrics.json` (https://ksycz.github.io/quality-golden-path/, fetched 2026-12-18). The published site is built from the tip of the lab's `main`, two merges after the pinned commit. `git diff --stat` between the two shows no change under `dashboard/`, `src/dashboard-metrics.ts` or `tests/dashboard-*`. All numbers matched.

- Escaped defects before: 3 in 182 releases = 1.65, shown as 1.6 (JavaScript's `toFixed(1)` on 1.648…).
- Risk Coverage: 31 ÷ 40 = 77.5%, shown as 78%. Before: 22 ÷ 40 = 55%.
- Feedback time: (13 + 14 + 14 + 13) ÷ 4 = 13.5. Before: (9 + 8 + 9 + 8) ÷ 4 = 8.5.
- Twelve weeks give nine four-week windows, from the one ending 28 September to the one ending 23 November.
- Diagnostics, week of 26 October and week of 23 November: pipeline 6 and 11 minutes, CI cost €0.40 and €0.90, mutation score 70 and 84.
- Teams and boxes, with bars at 70% and 1 per 100: Fremen good, Sardaukar lucky, Harkonnen exposed, Atreides wrong risks. The published `metrics.json` has the same four labels.

## Author's reasoning and illustrations

Not quoted from a source, and marked that way on the page:

- the two-line note on readers and decisions (the YAML block is an illustration);
- reading the three groups as "tension", and what a page with only some of the tiles would lead to;
- what to leave off the page;
- computing every number in one place (the lab does it; the reason given is the author's);
- the five parts of a tile, as a list;
- writing the "What isn't working" box by hand;
- the reading order in step 10 and the decision at its end;
- the two tables in steps 11 and 12, apart from the cells that describe the lab's code;
- the three points on agents;
- "Check it works, and its limits" and the pitfalls.

## Not verified

- **Nothing was built or run locally.** Node is not installed on the machine used. The page, the snippets' line ranges as rendered, and the end-to-end spec were not run. The lab's build and tests were not run either. Its code was read at the pinned commit, and its published page was fetched.
- **Grafana was read about, not used.** No tool was connected to the lab's `metrics.json`.
- **GitHub Pages access control** (private Pages sites on some plans) was not looked into beyond the quoted warning.


## Update on 2026-12-18: the lab pin moved to ebdbc868dedb5e22c8f6030efa0d84f66e0f9bd8

The page was reread against the new pin, and every snippet range was moved with `npm run check:lab-drift`. What changed in the lab, and on the page:

- **A missing value is "unknown", not "steady"** (lab pull request 82). `src/dashboard-metrics.ts` line 50: `if (current === null || previous === null) return 'unknown';`. `dashboard/render.ts` lines 82-87: `DIRECTION` has a fourth entry, `unknown`, shown as "○ not enough data". The rows above for lines 48-50 and 81-85 describe the old pin.
- **The diagnostics headings name the two weeks** (same pull request). `dashboard/render.ts` line 253: "Week of …" twice, and line 252 says "Each column is one week, not a 4-week window." The row above for line 169 and its "4 weeks before" / "Last week" headings describes the old pin.
- **A missing value prints as a bare "n/a"**: `withUnit` replaces `fixed` in `dashboard/render.ts`.
- **Run at the new pin, on a laptop with Node 22:** `npx vitest run` (922 passed) and `npm run dashboard`, then the headings were read in `site/index.html` ("Week of 26 Oct", "Week of 23 Nov"). The page was not opened in a browser.
