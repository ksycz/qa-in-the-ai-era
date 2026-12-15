# Sources for "Quality metrics: which question does each one answer?"

Every source was fetched on **2026-12-15**. ISTQB Glossary pages are a JavaScript app, so they were opened in a browser and the text read from the page. The two ISTQB syllabus PDFs were downloaded from istqb.org and their text extracted with macOS PDFKit. Other pages were fetched with `curl`, converted to text, and searched for each quote. Quotes are short and exact, except that curly quotation marks and apostrophes may be shown as straight ones.

Every number in the page's examples is made up, and the page says so. No lab data is used.

## ISTQB

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://glossary.istqb.org/en_US/term/goal-question-metric | Goals, then questions, then metrics | "A measurement approach that defines goals, derives questions to assess the achievement of those goals, and identifies metrics to answer the questions in a systematic and traceable manner." |
| https://istqb.org/wp-content/uploads/2026/08/ISTQB_CTAL-TM_Syllabus_v3.0.pdf, section 1.5.3 | Same | "Metrics are then selected that provide the necessary information to answer the question." |
| same, section 2.1.3 | Risk coverage | "Product risk coverage: The percentage of identified product risks that are mitigated by test cases" |
| same, section 2.1.3 | Requirements coverage | "Requirements coverage: The percentage of requirements that are covered by test cases" |
| https://glossary.istqb.org/en_US/term/defect-detection-percentage | DDP | "The number of defects found by a test level, divided by the number found by that test level and any other means afterwards." |
| https://glossary.istqb.org/en_US/term/escaped-defect | Escaped defect; wider than production | "A defect that is not detected by a test activity that is supposed to find it." |
| https://glossary.istqb.org/en_US/term/defect-density | Defect density | "The number of defects per unit size of a work product." |
| https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf, section 5.3.1 | Defects found is a common test metric | "Defect metrics (e.g., number and priorities of defects found/fixed, defect density, defect detection percentage)" |
| same, sections 4.3.1 and 4.3.2 | How statement and branch coverage are worked out | Exercised statements (or branches) divided by the total number, "expressed as a percentage" |

## DORA (dora.dev)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://dora.dev/guides/dora-metrics/ | Five metrics | "DORA has identified five software delivery performance metrics" |
| same | Change fail rate | "The ratio of deployments that require immediate intervention following a deployment." |
| same | Deployment rework rate | "The ratio of deployments that are unplanned but happen as a result of an incident in production." |
| same | Goodhart's law, the first pitfall listed | "Ignoring Goodhart's law and making broad statements" ... "increases the likelihood that teams will try to game the metrics." |
| same | Several metrics with tension | "Teams should identify multiple metrics, including some with a healthy amount of tension between them." |
| same | Don't split the metrics between teams | "Isolating teams with specific metrics can lead to friction and finger-pointing." |
| same | Compare with your own past | "The goal is to improve your team's performance over time, not to compete against other teams or organizations." |
| https://dora.dev/insights/dora-metrics-history/ | MTTR redefined in 2023 | "The metric historically known as "mean time to recover (MTTR)" or "time to restore service" was renamed and redefined as failed deployment recovery time." |
| same | Rework rate added in 2024 | "they introduced a fifth metric: deployment rework rate" |
| https://dora.dev/ai/gen-ai-report/report/ | AI adoption and stability | "a 25% increase in AI adoption is associated with a 1.5% decrease in delivery throughput and a 7.2% decrease in delivery stability" |
| https://dora.dev/insights/dora-2025-year-in-review/ | The 2025 finding | "AI improves throughput, but often at the cost of stability if your foundation isn't solid." |
| https://dora.dev/research/2025/measurement-frameworks/ | Keep existing measures as a baseline | "you can use existing measures as a baseline to help identify how a paradigm shift is changing the developer experience" |
| same | Adding AI suggestion acceptance, keeping review time | "you may need to add metrics on the acceptance rates of AI suggestions, model quality, or trust, while keeping existing measures of developer experience, such as perceived productivity and time spent reviewing code" |
| same | DORA is run by Google Cloud | "DORA is a program run by Google Cloud." (footer) |

The two findings on throughput differ (a decrease in the generative AI report, an improvement in 2025). The page gives each with its own report and draws only on what they share, lower stability.

## Google (Testing Blog, SRE workbook) and Stryker

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://testing.googleblog.com/2020/08/code-coverage-best-practices.html | Coverage is lossy and indirect | "it's a lossy and indirect metric that compresses a lot of information into a single number" |
| same | What isn't covered says more | "What's not covered is more meaningful than what is covered." |
| same | The article recommends gating, with care | "We should gate deployments that do not meet our code coverage standards." |
| same | Pressure on a number backfires | "pressure to 'hit the metric' almost never yields the desired outcome" |
| https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html | What a flaky result is | "a test that exhibits both a passing and a failing result with the same code" |
| same | 84% | "about 84% of the transitions we observe from pass to fail involve a flaky test!" |
| https://sre.google/workbook/implementing-slos/ | SLI formula | "the number of good events divided by the total number of events" |
| https://stryker-mutator.io/docs/mutation-testing-elements/mutant-states-and-metrics/ | Mutation score | "Mutation score detected / valid * 100" |

The Google coverage article recommends a coverage gate. This site uses mutation score for the gate. The page says so openly.

## Author's reasoning

Not quoted from a source, and marked that way on the page: the decision step added to GQM, the "what it can't tell you" and "how it gets gamed" columns, the flaky rate, time to feedback and escaped defects formulas, the wording of Goodhart's law (the DORA guide names the law and doesn't define it), "per thousand lines of code" as a common unit for defect density, the good or lucky grid, the list of numbers that say less than they seem to, the habits against gaming, and the steps for picking a small set.

The flaky example is arithmetic: 1 - 0.995^200 = 0.633, if the failures are independent.

## Left out

- The BrowserStack guide the owner named was used only to see which topics such an article covers. Nothing from it is quoted, paraphrased or cited.
- "Pass rate" and "requirements coverage" have no entry in the ISTQB Glossary ("Term not found"). Pass rate is explained in plain words, and requirements coverage comes from the syllabus.
