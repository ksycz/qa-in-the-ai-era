# Sources for "Severity, priority, impact and likelihood" and "Triage bugs"

Every source was fetched on **2026-12-12**. ISTQB Glossary pages are a JavaScript app, so they were rendered in a browser and the text read from the page. The ISTQB syllabus PDF was downloaded and its text extracted with macOS PDFKit. Other pages were fetched with `curl` and searched for each quote. Quotes are short and exact, for the owner's checking.

## Definitions

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://glossary.istqb.org/en_US/term/severity | Severity is the degree of impact of a defect | "The degree of impact that a defect has on the development, testing or operation of a component or system." |
| https://glossary.istqb.org/en_US/term/priority | Priority is the level of importance of a task | "The level of importance assigned to a task according to specific criteria." |
| https://glossary.istqb.org/en_US/term/risk | Risk (glossary wording; the page text uses the syllabus wording) | "A factor that could result in future negative consequences." |
| https://glossary.istqb.org/en_US/term/risk-impact | Impact is the damage if the risk happens | "The damage that will be caused if a risk becomes an actual outcome or event." |
| https://glossary.istqb.org/en_US/term/risk-likelihood | Likelihood is the probability it happens | "The probability that a risk will become an actual outcome or event." |
| https://glossary.istqb.org/en_US/term/risk-level | Risk level is defined by impact and likelihood | "The measure of a risk defined by risk impact and risk likelihood." |

## ISTQB Foundation syllabus v4.0.1

https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf (dated 2024-09-15)

| Section | Claim in the draft | What the source says |
|---|---|---|
| 5.2.1 (p. 52) | Likelihood and impact give the risk level; higher level, more important | "These two factors express the risk level, which is a measure for the risk. The higher the risk level, the more important is its treatment." |
| 5.2.3 (p. 52) | Multiply, or use a risk matrix | "In the quantitative approach the risk level is calculated as the multiplication of risk likelihood and risk impact. In the qualitative approach the risk level can be determined using a risk matrix." |
| 5.5 (p. 56) | Defect workflow: log, analyse and classify, decide, close | "log the reported anomalies, analyze and classify them, decide on a suitable response such as to fix or keep it as it is and finally to close the defect report" |
| 5.5 (p. 56) | A report may turn out not to be a defect | "may turn out to be real defects or something else (e.g., false–positive result, change request)"; status list includes "duplicate" and "rejected" |
| 5.5 (p. 57) | Severity and priority are separate report fields | "Severity of the defect (degree of impact) on the interests of stakeholders or requirements"; "Priority to fix" |
| 5.5 (p. 57) | The report field checklist | Identifier, title, date, author "including their role", test object and environment, context, steps, "Expected results and actual results", severity, priority, status, references |
| 5.5 (p. 57) | ISO/IEC/IEEE 29119-3 has the templates and calls them incident reports | "can be found in the ISO/IEC/IEEE 29119-3 standard, which refers to defect reports as incident reports." |

ISO/IEC/IEEE 29119 itself is paywalled. It is cited only through the ISTQB syllabus sentence above.

## Practitioner sources

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://firefox-source-docs.mozilla.org/bug-mgmt/guides/severity.html | Mozilla uses S1 to S4; S1 examples | "Examples of S1 bugs"; "Web search not working from URL bar"; "Crashes with data loss" |
| same | Context lowers severity: one OS only, or a setting fixes it | "It’s not marked as S1 since the issue is reproducible only on one OS"; "This is not an S1 since turning ETP off fixes the issue." (both listed as S2) |
| https://firefox-source-docs.mozilla.org/bug-mgmt/guides/priority.html | Priority as release time frames | "P1 Fix in the current release cycle"; "P2 Fix in the next release cycle or the following"; "P3 Backlog"; "P5 Will not fix, but will accept a patch" |
| https://bugzilla.readthedocs.io/en/latest/using/understanding.html | Who sets priority; do not change it on others' bugs | "The Priority field is used to prioritize bugs, either by the assignee, or someone else with authority to direct their time such as a project manager. It’s a good idea not to change this on other people’s bugs." |
| same | Severity runs from blocker to trivial | "from blocker (“application unusable”) to trivial (“minor cosmetic issue”)" |
| https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms | Issue forms in `.github/ISSUE_TEMPLATE`, with validations and default labels | "adding a YAML form definition file to the /.github/ISSUE_TEMPLATE folder"; "You can define different input types, validations, default assignees, and default labels" |
| same | Labels must already exist | "If a label does not already exist in the repository, it will not be automatically added to the issue." |

## Lab examples

| Where | Used for |
|---|---|
| playwright-ai-qa-workflow @ 40995144905fbc432d0a9caf6728a5bac3dc687c, README.md lines 59-61 | Each caught bug gets a report with steps, expected and actual result, severity and the failing test |
| playwright-ai-qa-workflow, docs/test-strategy.md lines 8-9 | Risks ranked by what a wrong result costs, then by likelihood |
| https://github.com/ksycz/playwright-ai-qa-workflow/issues/25 | An agent-written bug report with "Severity: High" and six failing tests |
| quality-golden-path @ 5fe241633ae36b3a5223bee1153a65d341a607be, risks.yml | The tier and risk list (concept page lab link only) |

## Dropped

- Mozilla wiki bug field definitions (https://wiki.mozilla.org/BMO/UserGuide/BugFields): the fetch returned no readable text, so its S1 to S4 definitions are not quoted. Only the examples page is used.
