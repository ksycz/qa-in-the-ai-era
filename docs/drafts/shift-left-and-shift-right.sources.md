# Sources for "Shift-left and shift-right"

Every source was fetched on **2026-12-12**. Each claim below was checked against the page text (curl, the HTML stripped to text, then a text search; the ISTQB PDF was extracted to text with macOS PDFKit). Quotes are short and exact.

## Shift-left

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf (v4.0.1, 2024-09-15, section 2.1.5, page 27) | Shift-left is the principle of early testing; testing earlier | "The principle of early testing (see section 1.3) is sometimes referred to as shift left because it is an approach where testing is performed earlier in the SDLC." |
| same | Shift-left does not mean later testing is dropped | "it does not mean that testing later in the SDLC should be neglected." |
| same | Good practices: review the specification, tests before code, CI and CD, static analysis, early non-functional tests | "Reviewing the specification from the perspective of testers"; "Writing test cases before the code is written"; "Using CI and even better CD as it comes with fast feedback"; "Completing static analysis of source code prior to dynamic testing"; "Performing non-functional testing starting at the component test level" |
| same | Costs earlier, saves later | "Shift left might result in extra training, effort and/or costs earlier in the process but is expected to save efforts and/or costs later in the process." |
| same (whole document) | "Shift right" is not a term in the syllabus | A text search of the extracted syllabus for "shift right" and "shift-right" finds nothing. "shift left" appears in 2.1.5 and the keywords. |

## Shift-right: production

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://sre.google/sre-book/service-level-objectives/ | Definitions of SLI and SLO | "An SLI is a service level indicator —a carefully defined quantitative measure of some aspect of the level of service that is provided."; "An SLO is a service level objective : a target value or range of values for a service level that is measured by an SLI." |
| https://sre.google/sre-book/embracing-risk/ | Error budget: the gap between the SLO and measured reliability; releases go out while budget remains | "The error budget provides a clear, objective metric that determines how unreliable the service is allowed to be within a single quarter."; "as long as there is error budget remaining—new releases can be pushed." |
| same | 100% is the wrong target | "100% is probably never the right reliability target" |
| https://sre.google/workbook/implementing-slos/ | An error budget policy, and a freeze when the budget is spent | "This commitment is formalized in an error budget policy."; "a production freeze halts certain changes to the system until there is sufficient error budget to resume changes." |
| https://sre.google/sre-book/monitoring-distributed-systems/ | Four golden signals | "The four golden signals of monitoring are latency, traffic, errors, and saturation." |
| same | Black-box monitoring is testing as a user would see it | "Black-box monitoring Testing externally visible behavior as a user would see it." |
| same | Every page (alert) should be actionable | "Every page should be actionable." |
| https://sre.google/sre-book/postmortem-culture/ | A postmortem records follow-up actions so the incident doesn't recur; blameless | "the follow-up actions to prevent the incident from recurring"; "Blameless postmortems are a tenet of SRE culture." |
| https://martinfowler.com/articles/qa-in-production.html (Rouan Wilsenach, 2017) | Tests cover only what you know about; production surprises | "Tests can only help you with scenarios you already know about."; "many production defects are surprises" |
| same | Relying only on production is an anti-pattern | "relying entirely on issues or testing in production for an understanding of the quality of your system is an Anti Pattern" |
| https://martinfowler.com/bliki/SyntheticMonitoring.html (Falé and Gebhardt, 2017) | Synthetic monitoring runs a subset of the automated tests against production on a schedule, and alerts | "runs a subset of an application's automated tests against the live production system on a regular basis."; "The results are pushed into the monitoring service, which triggers alerts in case of failures." |
| same | Clean up at the start of each run (the example journey) | "Go to the homepage, log in and remove all favourites, if any."
| same | Mark synthetic traffic so analytics can exclude it | "In order to exclude test requests from analytics we add a parameter (such as excluderequests=true ) to the URL." |

## Shift-right: releases

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://martinfowler.com/bliki/CanaryRelease.html (Danilo Sato, 2014) | Canary release: small subset of users first; rollback is rerouting | "slowly rolling out the change to a small subset of users before rolling it out to the entire infrastructure"; "the rollback strategy is simply to reroute users back to the old version" |
| https://sre.google/workbook/canarying-releases/ | Canarying is a partial, time-limited deployment plus evaluation that decides whether to go on | "We define canarying as a partial and time-limited deployment of a change in a service and its evaluation."; "This evaluation helps us decide whether or not to proceed with the rollout." |
| same | A canary limits the error budget spent | "impact on the budget is directly proportional to the amount of traffic exposed to defects." |
| https://martinfowler.com/articles/feature-toggles.html (Pete Hodgson) | Feature flags change behaviour without changing code; canary through a flag | "allowing teams to modify system behavior without changing code"; "only turning the new feature on for a small percentage of their total userbase" |
| same | Flags carry a cost; keep them few | "Savvy teams view their Feature Toggles as inventory which comes with a carrying cost" |

## Dropped

None. Every source above opened and matched.
