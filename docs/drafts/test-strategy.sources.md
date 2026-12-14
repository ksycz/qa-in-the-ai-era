# Sources for "Test strategy" and "Choose a test approach"

Every source was fetched on **2026-12-14**. The ISTQB PDFs were downloaded from istqb.org and read as text (PDFKit); quotes join the PDF's line breaks and are otherwise exact. Glossary terms were read through the glossary's API (`https://api.glossary.istqb.org/v1/terms/<slug>`, the data behind the public term pages); each is the en_US version marked current.

## Current versions checked

| Syllabus | Version and date | Where |
|---|---|---|
| Advanced Test Management (CTAL-TM) | v3.0, 2024/05/03. The certification page offers "ISTQB CTAL-TM Syllabus v3.0". | https://istqb.org/certifications/certified-tester-advanced-level-test-management-ctal-tm-v3-0/ → https://istqb.org/wp-content/uploads/2026/08/ISTQB_CTAL-TM_Syllabus_v3.0.pdf |
| Expert Test Management (CTEL-TM) | v2.0 Release. The Glossary dates it 2026-10-30. | https://istqb.org/certifications/certified-tester-expert-level-test-management/ → https://istqb.org/wp-content/uploads/2026/11/CTEL-TM-Expert-Level-Syllabus-Test-Management-V2.0-Release.pdf |
| Foundation (CTFL) | v4.0.1 | see `test-analysis.sources.md` |
| Testing with Generative AI (CT-GenAI) | v1.1, 2026/04/27 | see `test-analysis.sources.md` |

The strategy types (analytical, methodical and so on) are **not** in CTFL v4.0.1 or CTAL-TM v3.0 (searched the text for each name). They are in CTEL-TM v2.0, section 1.2.1, and in the Glossary, which tags each type to "Expert Test Management v2.0".

## Glossary

| URL | Definition (en_US, current) | Syllabi tagged |
|---|---|---|
| https://glossary.istqb.org/en_US/term/test-strategy | "A description of how to perform testing to reach test objectives under given circumstances." (version 4) | |
| https://glossary.istqb.org/en_US/term/test-approach | "The manner of implementing test tasks." (version 3) | |
| https://glossary.istqb.org/en_US/term/test-plan | "Documentation that describes test objectives, means and schedule for achieving test coordination." (version 3) | |
| https://glossary.istqb.org/en_US/term/test-policy | "High-level documentation describing the principles, approach and major objectives of the organization regarding testing." (version 1) | |
| https://glossary.istqb.org/en_US/term/analytical-test-strategy | "A test strategy in which an analysis of the test basis determines the test conditions to cover." (version 2) | Expert Test Management v2.0 (released_at 2026-10-30), Security Test Analyst v1.0 |
| https://glossary.istqb.org/en_US/term/model-based-test-strategy | "A test strategy in which a model determines the test conditions to cover." (version 2) | Expert TM v2.0 |
| https://glossary.istqb.org/en_US/term/methodical-test-strategy | "A test strategy which uses a predetermined set of test conditions to be covered." (version 2) | Expert TM v2.0 |
| https://glossary.istqb.org/en_US/term/process-compliant-test-strategy | "A test strategy in which a set of predefined processes determines the test conditions to cover." (version 2) | Expert TM v2.0 |
| https://glossary.istqb.org/en_US/term/reactive-test-strategy | "A test strategy in which the test object received determines the test conditions to cover." (version 2) | Expert TM v2.0 |
| https://glossary.istqb.org/en_US/term/consultative-test-strategy | "A test strategy whereby the test team relies on the input of one or more key stakeholders to determine the details of the strategy." Synonym: "directed test strategy". (version 1) | Expert TM 2011 and v2.0 |
| https://glossary.istqb.org/en_US/term/regression-averse-test-strategy | "A test strategy in which the risk of regression to a component or system determines the test conditions to  cover." (version 2) | Expert TM v2.0 |
| https://glossary.istqb.org/en_US/term/standard-compliant-test-strategy | Exists, but tagged only to Expert TM 2011 and Security Test Analyst. Not used on the page. | |

## CTAL-TM v3.0

| Section | Claim in the draft | What the source says |
|---|---|---|
| 0.11 (pp. 14-15) | Strategy: scope, approach, resources; documented in a test plan; organisational strategy; level or type strategies | "A test strategy defines the overall scope, approach, and resources for testing a system or a product. It is typically documented in a test plan or as part of other documents" / "the organizational test strategy, which is a high-level test strategy that describes how testing is done in an organization. A test strategy may also exist for a single test level or a test type" |
| same | Test approach; "a key decision" | "A test approach is the manner in which testing tasks are implemented, especially the selection and combination of test levels, test types, and test techniques for static and dynamic testing, as well as other test practices such as scripted testing, manual testing, back-to-back testing, etc. The test approach chosen by the test management role is a key decision in formulating an appropriate test strategy for a given context." |
| 1.4 intro (p. 34) | 29119-3 naming | "considered in the context of ISO/IEC/IEEE 29119-3 (where it is referred to as an “organizational test practice”)" / "A project test strategy (referred to as a \"test strategy\" in the ISO/IEC/IEEE 29119-3)" |
| same | Project strategy for a project, release or product | "a detailed test strategy for a project, a release, a product, or any other type of system development or acquisition initiative" |
| same | Documentation recommended, not necessarily a formal plan; contracts and regulators | "Documentation of the test strategy is recommended, but not necessarily in the form of a formal test plan." / "Documentation is also often required by contracts, agreements, regulatory bodies, or laws." |
| 1.4.1 (p. 34) | Examples: maintainability by static analysis or review; usefulness with users | "code maintainability can often be evaluated more effectively and efficiently using static code analysis or code review" / "the usefulness of functionality may be better validated with users through collaboratively developed manual acceptance tests" |
| 1.4.2 (pp. 34-35) | The seven factors | "Domain", "Organizational goals and overarching quality characteristics", "The project goals and type of project", "Test resources", "The software development lifecycle model used for the project", "Interfaces with other systems", "Availability of test data". CI example: "A software lifecycle with continuous integration requires more automated testing than one-off development using a waterfall model" |
| 1.4.3 (p. 36) | SMART objectives | "This can be done by using the S.M.A.R.T. goal methodology" with "S = specific", "M = measurable", "A = achievable", "R = relevant", "T = timely" |

## CTFL v4.0.1

| Section | Claim in the draft | What the source says |
|---|---|---|
| 1.4.2 (p. 19) | Context factors include stakeholders and team members, and affect strategy, automation, coverage | "Stakeholders (needs, expectations, requirements, willingness to cooperate, etc.)"; "Team members (skills, knowledge, level of experience, availability, training needs, etc.)"; "These factors will have an impact on many test-related issues, including: test strategy, test techniques used, degree of test automation, required level of coverage" |
| 5.1.1 (p. 48) | The plan follows the policy and strategy or explains deviations; contents | "Demonstrates that testing will adhere to the existing test policy and test strategy (or explains why the testing will deviate from them)"; contents include "Context of testing", "Risk register", "Test approach (e.g., test levels, test types, test techniques, ... deviations from the test policy and test strategy)", "Budget and schedule" |

## CTEL-TM v2.0

| Section | Claim in the draft | What the source says |
|---|---|---|
| 1.2.1 (p. 18) | Analytical includes requirements-based and risk-based; success and failure | "Analytical test strategies include requirements-based testing and risk-based testing, where the TME analyzes the test basis to identify coverage areas (i.e., test conditions). These test strategies excel when comprehensive documentation exists, and stakeholders' engagement is available." / "may be unsuccessful when testware is poor; requirements change frequently, or stakeholders' input is unavailable." |
| same | Model-based | "leverage models for various software aspects such as operational profiles, system architecture, data and behavior, or usage patterns. These test strategies work well when appropriate models exist, and tool support is available. Risks are related to insufficient data and domain knowledge for model construction" |
| same | Methodical | "use quality standards or domain-specific test techniques"; "particularly valuable when test conditions are well-defined, and acceptance criteria are established. However, methodical test strategies require careful adaptation when project contexts, technologies, or priorities change." |
| same | Process-compliant | "follow established standards like ISO, IEEE, the FDA, Agile software development, or organizational processes" / "Defects occur through misapplication, inadequate training, or forcing standards into incompatible situations." |
| same (p. 19) | Reactive: heuristic and empirical, adapts quickly | "involve dynamic (heuristic and/or empirical) test techniques"; "excel in rapidly evolving environments"; "the primary risk lies in potential delays in identifying critical failures"; "Success depends on maintaining adequate visibility into coverage" |
| same | Consultative | "rely on stakeholders' input to define test objectives and priorities"; "Defects arise from conflicting stakeholders' priorities, inadequate stakeholders' knowledge, or insufficient consultation coverage." |
| same | Regression-averse | "focus on preventing regression through extensive test automation and systematic confirmation testing. These test strategies are crucial for iterative development models but require automated test processes, dedicated and maintainable test automation infrastructure" / "insufficient test automation skills" |
| same | Blending | "Test strategy blending often provides optimal solutions, combining complementary approaches while mitigating individual test strategy weaknesses." |
| 1.2.2 (p. 19) | Failure patterns | "applying methodical test strategies to rapidly evolving systems or using consultative test strategies when stakeholders lack domain knowledge"; "model-based testing without statistical expertise or regression-averse test strategies without technical infrastructure"; "Poor documentation practices undermine analytical test strategies, while insufficient stakeholders' engagement compromises consultative test strategies." |
| same (p. 20) | Poor measurement | "Test strategies may appear successful while failing to achieve intended objectives due to inappropriate test metrics or insufficient test monitoring." |
| same | Pivoting, blending, reallocation | "test strategy pivoting, where alternative approaches replace failing test strategies, and test strategy blending, where additional test strategies supplement struggling approaches. Test resource reallocation may address capability gaps" |
| 1.2.3 (p. 21) | Stakeholder review and approval; regular review | "the developed test strategy undergoes stakeholders' review, pilot testing when feasible, and formal approval" / "As projects evolve and circumstances change, test strategies must be regularly reviewed" |

## CT-GenAI v1.1

| Section | Claim in the draft | What the source says |
|---|---|---|
| 3.1.2 (p. 36) | Check that generated testware represents the strategy; non-functional tests underrepresented | "Reviewing whether generated testware (e.g., test code or synthetic test data) fairly and accurately represent the defined test strategy and coverage requirements." / "Assessing biases related to test types, such as underrepresented non-functional tests in the generated output of the LLM." |

## Lab (playwright-ai-qa-workflow, pinned commit 32b47361cf47808c9c6f98c0f754caa975ed493a)

| File | Used for |
|---|---|
| docs/test-strategy.md, lines 1-10 | One page; the planner reads it; `review-test-plan` checks the plan; risks ranked by cost to the visitor |
| docs/test-strategy.md, lines 34-46 | AI and human roles |
| docs/test-strategy.md, lines 22-31, 48-53, 62-71 | Read on the page as analytical and regression-averse, with test data from the analytical part (the author's reading; the lab doesn't use these names) |

## Not used

- ISO/IEC/IEEE 29119-1 and -3: iso.org and standards.ieee.org returned HTTP 403. Mentioned only through the CTAL-TM and CTFL sentences above.
