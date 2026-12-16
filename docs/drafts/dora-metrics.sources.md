# Sources for "DORA metrics: what the five delivery numbers tell a tester"

Every source was fetched on **2026-12-16** with `curl`, converted to text, and searched for each quote. All of them are pages on dora.dev. Quotes are short and exact, except that curly quotation marks and apostrophes may be shown as straight ones.

Every number in the page's examples is made up, and the page says so. No lab data is used.

The full report PDFs were **not** opened. The findings about AI are quoted from DORA's own summary pages for each report, listed below.

## The metrics

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://dora.dev/guides/dora-metrics/ | DORA is run by Google Cloud | "DORA is a program run by Google Cloud." (page footer) |
| same | Five metrics | "DORA has identified five software delivery performance metrics" |
| same | Throughput | "Throughput is a measure of how many changes can move through the system over a period of time." |
| same | Instability | "Instability is a measure of how well the software deployments go." |
| same | Change lead time | "The amount of time it takes for a change to go from committed to version control to deployed in production." |
| same | Deployment frequency | "The number of deployments over a given period or the time between deployments." |
| same | Failed deployment recovery time, listed under throughput | "The time it takes to recover from a deployment that fails and requires immediate intervention." |
| same | Change fail rate | "The ratio of deployments that require immediate intervention following a deployment." |
| same | Deployment rework rate | "The ratio of deployments that are unplanned but happen as a result of an incident in production." |
| same | Fast and stable go together | "DORA's research has repeatedly demonstrated that speed and stability are not tradeoffs." and "Top performers do well across all five metrics, and low performers do poorly." |
| same | Lagging indicators | "Lagging indicators for software development and delivery practices." |
| same | Small changes improve all five | "A common approach to improving the five key metrics discussed in this guide is reducing the batch size of changes for an application." |
| same | One application at a time | "best suited for measuring one application or service at a time" |
| same | Not a metric per team | "Isolating teams with specific metrics can lead to friction and finger-pointing." |
| same | Comparing different applications | "Comparing metrics between vastly different applications (for example, a mobile app and a mainframe system) can be misleading." |
| same | A metric as a goal | "making broad statements like, "Every application must deploy multiple times per day by year's end," increases the likelihood that teams will try to game the metrics." |
| same | Precise data may not be worth it at first | "Building integrations to multiple systems to get precise data about your software delivery performance might not be worth the initial investment." |
| same | Steps to start | "Set a baseline for your application's current performance using the DORA Quick Check." Then a conversation about friction points, a commitment to improve the most significant constraint, a plan, the work, and a check of progress. |
| same | What to measure in the plan | "you may decide to measure how long code reviews take or the quality of your tests" |
| https://dora.dev/quickcheck/ | Five questions | "responding to five multiple-choice questions" |

The page lists six of DORA's seven pitfalls. The one left out is "Competing".

## History

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://dora.dev/insights/dora-metrics-history/ | Four variables in 2014 | "They began with four variables: deployment frequency, lead time for changes, mean time to recover (MTTR), and change fail rate." |
| same | Two groups in 2015 | "By 2015, the model solidified into the duality of throughput and stability." |
| same | 2023 change | "renamed and redefined as failed deployment recovery time" |
| same | Why | "previous definitions did not distinguish between a failure initiated by a software change and a failure caused by external factors, such as a data center outage" |
| same | Fifth metric in 2024 | "they introduced a fifth metric: deployment rework rate" |

## Testing practices

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://dora.dev/capabilities/test-automation/ | Testers next to developers; a role | "Allow testers to work alongside developers throughout the software development and delivery process. (Note that "tester" is a role, not necessarily a full-time job" |
| same | Manual testing continues | "Perform manual test activities such as exploratory testing, usability testing, and acceptance testing throughout the delivery process." |
| same | Fast feedback | "Developers should be able to get feedback from automated tests in less than ten minutes" |
| same | Flaky tests | "In particular, don't tolerate flaky tests." |
| same | Reviewing the suites | "Continuously review and improve test suites to better find defects and keep complexity and cost under control." |
| same | Who owns automated tests | "when developers are primarily responsible for creating and maintaining suites of automated tests, and when it is easy for developers to fix acceptance test failures, this drives improved performance" |
| same | Testers still matter | "Testers and QA teams continue to have an important role in this way of working." |
| same | A defect in production | "if they discover defects in production, the pipeline must be improved, perhaps by adding or updating tests" |

## AI

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://dora.dev/ai/gen-ai-report/report/ | Throughput and stability | "a 25% increase in AI adoption is associated with a 1.5% decrease in delivery throughput and a 7.2% decrease in delivery stability" |
| same | Larger changes | "it often leads to larger batch sizes, which are slower to review and more prone to creating system instability" |
| same | Safeguards | "organizations must reinforce safeguards like automated testing and fast code reviews" |
| https://dora.dev/insights/dora-2025-year-in-review/ | The 2025 report | "We found that AI improves throughput, but often at the cost of stability if your foundation isn't solid." |
| https://dora.dev/research/2025/dora-report/ | Amplifier | "AI's primary role is as an amplifier, magnifying an organization's existing strengths and weaknesses" |
| https://dora.dev/capabilities/working-in-small-batches/ | Safety net | "It acts as a safety net for AI adoption." |
| same | Review effort | "the cognitive load required to review a small chunk of machine-generated code may be higher per line than reviewing human-written code" |

## Author's reasoning and illustrations

Not quoted from a source, and marked that way on the page:

- the opening story and the worked example with 20 deployments;
- the plain-words column of the metrics table;
- the advice to write down what "immediate intervention" means and where the clock starts;
- the reading of the research for testers in "Fast and stable go together";
- the table "What a tester can move", apart from the DORA quote under it;
- judging testers on the change fail rate alone leads to blocked releases;
- the list "What the metrics can't tell you", apart from the quote on comparing applications;
- the four points for testers at the end of "What changes with AI";
- the last three pitfalls.

## Not verified

- **The report PDFs.** The 2024 and 2025 reports and the generative AI report were not opened. Their findings are quoted from DORA's summary pages. The page does not give page numbers or details beyond those summaries.
- **Benchmarks.** The page gives no performance levels (such as "elite") and no benchmark values. None were checked.
- **What the name once stood for.** The roadmap entry says "DevOps Research and Assessment". No page opened for this draft states it, so the page doesn't. DORA's year in review says the name was "de-acronymed" in 2025; the page doesn't use that either.
- **The Quick Check itself** was not taken. Only its landing page was read.
- Nothing was built or run locally. Node is not installed on the machine this was written on.
