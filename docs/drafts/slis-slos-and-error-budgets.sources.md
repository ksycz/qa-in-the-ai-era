# Sources for "SLIs, SLOs and error budgets" and "Set an SLO and an error budget"

Every source was fetched on **2026-12-13**. Each claim below was checked against the page text (curl, HTML stripped to text, then a text search). Quotes are short and exact, except that curly apostrophes on sre.google are shown as straight ones.

## Google SRE book

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://sre.google/sre-book/service-level-objectives/ | Definition of SLI | "An SLI is a service level indicator", "a carefully defined quantitative measure of some aspect of the level of service that is provided" |
| same | Definition of SLO | "An SLO is a service level objective : a target value or range of values for a service level that is measured by an SLI" |
| same | Definition of SLA | "SLAs are service level agreements : an explicit or implicit contract with your users that includes consequences of meeting (or missing) the SLOs they contain" |
| same | The SLO vs SLA test | "ask \"what happens if the SLOs aren't met?\": if there is no explicit consequence, then you are almost certainly looking at an SLO" |
| same | SLAs are business decisions | "SLAs are closely tied to business and product decisions" |
| same | Correctness for all systems | "All systems should care about correctness" |
| same | Storage SLIs: latency, availability, durability | "Storage systems often emphasize latency , availability , and durability" |
| same | Percentiles, worst case | "a high-order percentile, such as the 99th or 99.9th, shows you a plausible worst-case value" |
| same | Choosing targets: safety margin, don't overachieve, few SLOs, avoid absolutes, perfection can wait | Headings "Keep a safety margin", "Don't overachieve", "Have as few SLOs as possible", "Avoid absolutes", "Perfection can wait"; "if you can't ever win a conversation about priorities by quoting a particular SLO, it's probably not worth having that SLO"; "It's better to start with a loose target that you tighten than to choose an overly strict target" |
| https://sre.google/sre-book/embracing-risk/ | Past a point, more reliability is worse | "past a certain point, however, increasing reliability is worse for a service (and its users) rather than better!" |
| same | Each nine is an order of magnitude (how-to pitfalls) | "Each additional nine corresponds to an order of magnitude improvement toward 100% availability." |
| same | Decisions not driven by politics, fear or hope | "Nor should such decisions be driven by politics, fear, or hope." |
| same | Error budget as a control loop for release speed (AI point: the brake) | "Many products use this control loop to manage release velocity: as long as the system's SLOs are met, releases can continue."; "releases are temporarily halted while additional resources are invested in system testing" |
| same | Error budget as an objective metric | "The error budget provides a clear, objective metric that determines how unreliable the service is allowed to be within a single quarter." |

## Google SRE workbook

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://sre.google/workbook/implementing-slos/ | 100% is the wrong number | "Once you agree that 100% is the wrong number, how do you determine the right number?" |
| same | SLI as good events over total events | "we generally recommend treating the SLI as the ratio of two numbers: the number of good events divided by the total number of events" |
| same | Pipeline SLIs: freshness, correctness, coverage | "Pipeline Freshness The proportion of the data that was updated more recently than some time threshold."; "Pipeline Correctness The proportion of records coming into the pipeline that resulted in the correct value coming out." |
| same | Rolling vs calendar window | "can use either a rolling window or a calendar-aligned window"; "Rolling windows are more closely aligned with user experience" |
| same | Four-week rolling window | "We have found a four-week rolling window to be a good general-purpose interval." |
| same | Error budget is 100% minus the SLO; 3,000,000 request example | "the error budget is 100% minus the SLO"; "a service that receives 3 million requests over a four-week period had a budget of 3,000 (0.1%) errors"; "If a single outage is responsible for 1,500 errors, that error costs 50% of the error budget." |
| same | Error budget policy as a commitment; otherwise a KPI | "This commitment is formalized in an error budget policy."; "SLO compliance will simply be another KPI (key performance indicator) or reporting metric" |
| same | Stakeholder approval tests the SLO | "Getting the error budget policy approved by all key stakeholders" "is a good test for whether the SLOs are fit for purpose" |
| same | Production freeze | "a production freeze halts certain changes to the system until there is sufficient error budget to resume changes" |
| same | SLI data sources | "Application server logs Load balancer monitoring Black-box monitoring Client-side instrumentation" |
| https://sre.google/workbook/slo-document/ | 5xx as failure, other statuses success | "Any HTTP status other than 500–599 is considered successful." (en dash in the original) |
| same | 97% example, 30,000 errors | "the API availability error budget is 3% (100% – 97%) of 1,000,000: 30,000 errors" |
| same | Targets from four weeks of data, rounded down | "Availability and latency SLIs were based on measurement over the period 2018-01-01 to 2018-01-28. Availability SLOs were rounded down to the nearest 1%" |
| https://sre.google/workbook/error-budget-policy/ | Releases go ahead within SLO | "If the service is performing at or above its SLO, then releases (including data changes) will proceed according to the release policy." |
| same | Halt when budget spent | "we will halt all changes and releases other than P0 1 issues or security fixes until the service is back within its SLO" |
| same | Must work on reliability if own bug; may continue if company-wide network problem; out of scope users; miscategorized errors | "A code bug or procedural error caused the service itself to exceed the error budget."; "The outage was caused by a company-wide networking problem."; "The error budget was consumed by users out of scope for the SLO (e.g., load tests or penetration testers)."; "Miscategorized errors fail to consume budget" |
| same | 20% incident postmortem | "If a single incident consumes more than 20% of error budget over four weeks, then the team must conduct a postmortem." |
| same | Escalation to CTO | "the issue should be escalated to the CTO to make a decision" |
| same | Not a punishment | "This policy is not intended to serve as a punishment for missing SLOs." |
| https://sre.google/workbook/error-budget-policy/ (Appendix B, "Background" section) | 70% of outages from changes | "Changes are a major source of instability, representing roughly 70% of our outages" |
| same | 1,000,000 requests, 1,000 errors | "If our service receives 1,000,000 requests in four weeks, a 99.9% availability SLO gives us a budget of 1,000 errors over that period." |
| https://sre.google/workbook/alerting-on-slos/ | Burn rate definition | "Burn rate is how fast, relative to the SLO, the service consumes the error budget." |
| same | Burn rate 1 over 30 days | "With an SLO of 99.9% over a time window of 30 days, a constant 0.1% error rate uses exactly all of the error budget: a burn rate of 1." |
| same | Burn rate table | Table 5-4: "1 0.1% 30 days 2 0.2% 15 days 10 1% 3 days 1,000 100% 43 minutes" |
| same | Alert starting points | "We recommend 2% budget consumption in one hour and 5% budget consumption in six hours as reasonable starting numbers for paging, and 10% budget consumption in three days as a good baseline for ticket alerts."; Table 5-6: "2% 1 hour 14.4 Page" |
| same | Low traffic | "It's harder to automatically distinguish unimportant events in low-traffic services." |

## AI and delivery stability (DORA, DevOps Research and Assessment, dora.dev)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://dora.dev/ai/gen-ai-report/report/ | A 25% increase in AI adoption went with a 7.2% decrease in delivery stability | "a 25% increase in AI adoption is associated with a 1.5% decrease in delivery throughput and a 7.2% decrease in delivery stability" |
| same | Larger batch sizes, slower to review | "it often leads to larger batch sizes, which are slower to review and more prone to creating system instability" |
| https://dora.dev/research/2024/dora-report/ | 2024 report summary: AI hurts delivery stability | "it also negatively impacts software delivery stability and throughput" |
| https://dora.dev/insights/dora-2025-year-in-review/ | 2025 report: throughput up, stability often down | "We found that AI improves throughput, but often at the cost of stability if your foundation isn't solid." (curly apostrophe in the original) |

The Google Cloud blog post used in the first draft was removed: blogs are not allowed as sources. The 2025 report restates the stability cost, but finds throughput goes up, unlike the earlier figure.

## AI points: release gate and quality SLIs (official docs)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://sre.google/workbook/canarying-releases/ | SLOs and error budgets measure the impact of releases (AI point: release gate signal) | "you can use the concept of SLOs and error budgets to measure the impact of releases on your reliability" |
| same | Canary verdict feeds the release process | "An evaluation process to evaluate if the canaried change is \"good\" or \"bad.\""; "Integration of the canary evaluations into the release process." (curly quotes in the original) |
| https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability | Quality metrics for AI features (AI point: quality SLIs) | "The rate of irrelevant or harmful responses."; "The rate of successful task completion by the agent." |
| same | Example SLO for harmful output | "Rate of harmful output must be below 0.1%." |
| same | SLOs for AI and ML services from the users' perspective | "defining SLOs that quantify acceptable levels of reliability and performance for your AI and ML services from the users' perspective" |

## Computed, not quoted

- 99.9% over 30 days as full-outage minutes: 30 × 24 × 60 × 0.001 = 43.2 minutes. 99.99%: 4.32 minutes. Four weeks (28 days) at 99.9%: 40.32 minutes.
- The SLI, SLO and SLA table values and the transfer service examples are illustrations.

## Marked as the author's reasoning on the page

- Agents make changes cheaper and faster, so the budget is the brake that is left (the control loop itself is sourced to the SRE book).
- Applying the release gate signal to agent-written changes (the release-impact use of SLOs is sourced to the workbook's Canarying Releases chapter).
- How to measure the AI quality SLI (sampled answers checked automatically or by a person). The metric itself is sourced to Google Cloud's AI and ML reliability guidance.
- The budget-left thresholds in the how-to (marked on the page as an example, not a standard).
- How testers use SLOs (test what the SLI measures, test the SLI, budget sets test depth).
- "Valid events" as the name for the counted events (the workbook says "total number of events").
