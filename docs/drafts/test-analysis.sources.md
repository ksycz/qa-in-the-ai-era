# Sources for "Test analysis" and "Find the test conditions in a requirement"

Every source was fetched on **2026-12-14**. The ISTQB PDFs were downloaded from istqb.org and read as text (PDFKit); quotes below join the PDF's line breaks and are otherwise exact. Glossary terms were read through the glossary's own API (`https://api.glossary.istqb.org/v1/terms/<slug>`, the data behind the public term pages), and each entry is the en_US version marked current.

## Current versions checked

| Syllabus | Version and date | Where |
|---|---|---|
| Foundation (CTFL) | v4.0.1, 2024-09-15. The CTFL page offers v4.0.1 as the syllabus download. | https://www.istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/ → https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf |
| Advanced Test Analyst (CTAL-TA) | v4.0 GA, 2025/05/02. The page lists "ISTQB_CTAL-TA_Syllabus_v4.0" as the syllabus. | https://istqb.org/certifications/certified-tester-advanced-level-test-analyst/ (download id 5745) |
| Testing with Generative AI (CT-GenAI) | v1.1, 2026/04/27 ("CT-GenAI v1.1 Minor Update") | https://istqb.org/certifications/gen-ai/ (download id 6295) |

## Test analysis and test design

| Source | Claim in the draft | What the source says |
|---|---|---|
| CTFL v4.0.1, 1.4.1 (p. 19) | Test analysis: testable features, conditions defined and prioritised by risk, test basis and test object evaluated for defects and testability | "Test analysis includes analyzing the test basis to identify testable features. Associated test conditions are defined and prioritized, taking the related risks and risk levels into account (see section 5.2). The test basis and the test object are also evaluated to identify defects they may contain and to assess their testability." |
| same | Analysis answers "what to test?" | "Test analysis answers the question “what to test?” in terms of measurable coverage criteria." |
| same | Design answers "how to test?" | "Test design includes elaborating the test conditions into test cases and other testware (e.g., test charters)." / "Test design answers the question “how to test?”." |
| CTFL v4.0.1, 1.4.3 (p. 20) | Analysis work products | "Test analysis work products include: (prioritized) test conditions (e.g., acceptance criteria, see section 4.5.2), and defect reports regarding defects in the test basis (if not fixed directly)." |
| same | Design work products | "Test design work products include: (prioritized) test cases, test charters, coverage items, test data requirements and test environment requirements." |
| CTFL v4.0.1, 1.4.4 (p. 20) | Traceability from test basis to testware, results and defects | "it is important to establish and maintain traceability throughout the test process between the test basis elements, testware associated with these elements (e.g., test conditions, risks, test cases), test results, and defects." |
| CTFL v4.0.1, 4.1 | Techniques support analysis and design | "Test techniques support the tester in test analysis (what to test) and in test design (how to test)." |

## The Advanced Test Analyst's view

| Source | Claim in the draft | What the source says |
|---|---|---|
| CTAL-TA v4.0, 1.2.1 (p. 15) | Verbal information is part of the test basis | "This includes not only documentation but also verbal information, e.g., conversations in collaborative user story writing" |
| same | Three entry criteria | "Test planning has been performed, and the test scope, test objectives, and test approach are clear." / "The test basis (containing information such as requirements or user stories) is defined." / "The product risks already identified have been evaluated and documented if required." |
| same | Evaluating the test basis gives early feedback; unfixed defects must be documented | "The TA evaluates the test basis to identify any defects it may contain and assess its testability, thus providing early feedback to the product owners." / "If not directly fixed, defects regarding the test basis must be documented." |
| same | Conditions prioritised, traceable, and shaped by product risk | "The TA defines and prioritizes test conditions for each test item in scope." / "must be traceable to the elements of the test basis. The scope and focus of the test conditions take the product risks into consideration." |
| same | High-level to detailed, the screen x example, early start to design | "starting with high-level test conditions such as ’functionality of screen x’. Next, the TA defines more detailed test conditions such as ’Screen x rejects account numbers that are one digit too short’. This approach supports sufficient coverage and enables an early start to the test design" |
| same | Stakeholders review the conditions | "The TA involves the stakeholders in reviewing the test conditions to ensure the test basis is clearly understood and that testing is aligned with the test objectives." |
| CTAL-TA v4.0, 5.2.1 (p. 50) | Modelling a specification reveals incompleteness, inconsistency, ambiguity | "Formalization and visualization of the test conditions in a model efficiently reveal defects such as incompleteness, inconsistencies, or ambiguities." Rule-based models such as decision tables find "omissions, inconsistencies, ambiguities, redundancies". |

## Glossary

| URL | Claim | Definition (en_US, current version) |
|---|---|---|
| https://glossary.istqb.org/en_US/term/test-analysis | Definition | "The activity that identifies test conditions by analyzing the test basis." (version 2) |
| https://glossary.istqb.org/en_US/term/test-condition | Definition | "A testable aspect of a component or system that is intended to be tested." (version 4) |
| https://glossary.istqb.org/en_US/term/test-basis | Definition | "The body of knowledge used as the basis for test analysis and test design." (version 2) |

## Generative AI

| Source | Claim in the draft | What the source says |
|---|---|---|
| CT-GenAI v1.1, 2.2.1 (p. 24) | GenAI supports generating, prioritising and mapping test conditions | "GenAI can support test analysis tasks by generating and prioritizing test conditions, identifying defects in the test basis and providing coverage analysis." Bullets include "Generating test conditions based on the test basis", "Prioritize test conditions based on risk level", "Support coverage analysis". |
| CT-GenAI v1.1, 2.2.1 (HO-2.2.1b) | Human verification of each stage | "Practice prompt chaining and human verification to progressively analyze a given user story and refine acceptance criteria" (objective title, p. 25); the exercise has "human verification of the results of each stage." |
| CT-GenAI v1.1, 3.1.1 | Hallucinated tests for criteria that don't exist | "suggesting test cases that verify non-existent acceptance criteria" |
| CT-GenAI v1.1, 2.2.3 (regression testing, p. 27) | Output must be checked depending on risk | "However, the testers must be aware that GenAI can make mistakes. The generated output must therefore be carefully checked, depending on the associated risk (see chapter 3)." |

## Lab files (playwright-ai-qa-workflow, pinned commit 32b47361cf47808c9c6f98c0f754caa975ed493a)

| File | Used for |
|---|---|
| requirements/order.md, lines 9-16 | REQ-1.3, the worked example (line 11); REQ-1.1 and REQ-1.6 for the question that survives |
| requirements/total.md, line 11 | REQ-3.3, each visitor is its own line item, answers "is a ticket a visitor?" |
| .claude/skills/refine-requirements/SKILL.md, lines 8-20 | The agent only reports; checklist; silence becomes a question |
| docs/test-strategy.md, lines 12-18 | Risks ranked by what a wrong result costs the visitor |

## Not used

- ISO/IEC/IEEE 29119 (parts 1 to 4): iso.org and standards.ieee.org returned HTTP 403 to the fetch. Not cited.
