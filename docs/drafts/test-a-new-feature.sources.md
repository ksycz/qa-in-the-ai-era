# Sources for "Test a new feature, start to finish"

Every source was fetched on **2026-12-13**. The ISTQB syllabus was downloaded with `curl` and its full text extracted; each quote was checked against that text. The other quotes were checked word for word against the page text fetched with `curl` (HTML tags stripped, white space collapsed). Quotes are short and exact.

The lab examples come from [pull request 65](https://github.com/ksycz/quality-golden-path/pull/65) in quality-golden-path, pinned at `5ad461be80154374b94c7e4cb9822610131af9ad`, and from its branch commits.

## Testing from requirements: the test basis and expected results

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf (1.4.1, p. 19) | Test analysis starts from the test basis, such as the requirement | "Test analysis includes analyzing the test basis to identify testable features." |
| same (1.4.1, p. 19) | The test basis itself is checked for defects and testability | "The test basis and the test object are also evaluated to identify defects they may contain and to assess their testability." |
| same (1.4.1, p. 19) | Test analysis answers "what to test" | "Test analysis answers the question “what to test?” in terms of measurable coverage criteria." |
| same (1.4.1, Test execution, p. 19) | A test compares actual results with expected results; the expected result must come from somewhere other than the code | "Actual test results are compared with the expected results." |
| same (2.1.5, p. 27) | Testers review the specification and find ambiguities and gaps | "These review activities on specifications often find potential defects, such as ambiguities, incompleteness, and inconsistencies" |
| same (2.1.2, p. 26) | Testers review drafts early | "Testers are involved in reviewing work products as soon as drafts of these work products are available" |
| same (1.3, p. 18) | Early testing saves time and money | "3. Early testing saves time and money." |

Not used: the ISTQB glossary pages for "test oracle" and "test basis" (https://glossary.istqb.org/en_US/term/test-oracle, https://glossary.istqb.org/en_US/term/test-basis) load their text with JavaScript and returned no definition. The CTFL v4.0.1 syllabus text does not contain the words "test oracle", so the draft does not quote a definition of it.

## Tests written before the code

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf (2.1.3, p. 26) | In TDD, ATDD and BDD the tests are defined before the code | "since the tests are defined before the code is written." |
| same (2.1.3, p. 26) | TDD: tests first, then code, then refactor | "Tests are written first, then the code is written to satisfy the tests, and then the tests and code are refactored" |
| https://martinfowler.com/bliki/TestDrivenDevelopment.html | TDD guides development by writing tests | "is a technique for building software that guides software development by writing tests." |
| same | Writing the test first makes you design the interface first | "thinking about the test first forces us to think about the interface to the code first." |
| https://www.agilealliance.org/glossary/atdd/ | ATDD: people with different perspectives write acceptance tests before the functionality | "involves team members with different perspectives" … "collaborating to write acceptance tests in advance of implementing the corresponding functionality." |

## Reviewing AI-generated tests

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/copilot/tutorials/write-tests | Generated tests can miss cases | "may not cover all scenarios" |
| same | Review generated tests and add the missing ones | "you should always review the generated code and add any additional tests that may be necessary." |
| https://arxiv.org/abs/2402.09171 (Alshahwan et al., "Automated Unit Test Improvement using Large Language Models at Meta", abstract) | At Meta, many generated tests did not build, pass reliably, or add coverage, so they were filtered | "75% of TestGen-LLM's test cases built correctly, 57% passed reliably, and 25% increased coverage" |

Not used: Barr et al., "The Oracle Problem in Software Testing: A Survey" (https://doi.org/10.1109/TSE.2014.2372785). The IEEE page returned no abstract to an automated fetch.
