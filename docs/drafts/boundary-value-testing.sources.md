# Sources for "Boundary value testing" and "Write boundary value tests"

Every source was fetched on **2026-12-13**. Each quote below was checked word for word against the fetched text (the PDF was converted to text and whitespace normalised; the web pages were fetched with curl and the tags stripped). Quotes are short and exact.

## ISTQB Certified Tester Foundation Level Syllabus v4.0.1

URL: https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf (v4.0.1, dated 2024-09-15, 78 pages). This is the current published file of the v4.0 syllabus, with corrections.

| Section | Claim in the draft | What the source says |
|---|---|---|
| 4.2.1, p. 39 | Elements of a partition are expected to be processed the same way | "based on the expectation that all the elements of a given partition are to be processed in the same way by the test object" |
| 4.2.1, p. 39 | One test per partition is enough for EP | "Therefore, one test for each partition is sufficient." |
| 4.2.1, p. 39 | Partitions for outputs, configuration, internal and time-related values too | "including inputs, outputs, configuration items, internal values, time-related values, and interface parameters" |
| 4.2.1, p. 39 | Partitions don't overlap and aren't empty | "The partitions must not overlap and must be non-empty sets." |
| 4.2.1, p. 40 | Valid and invalid partitions | "A partition containing valid values is called a valid partition. A partition containing invalid values is called an invalid partition." |
| 4.2.1, p. 40 | Full EP coverage includes invalid partitions | "test cases must exercise all identified partitions (including invalid partitions) by covering each partition at least once" |
| 4.2.2, p. 40 | BVA needs ordered partitions; boundary values are min and max | "Therefore, BVA can only be used for ordered partitions. The minimum and maximum values of a partition are its boundary values." |
| 4.2.2, p. 40 | Why boundaries | "BVA focuses on the boundary values of the partitions because developers are more likely to make errors with these boundary values." |
| 4.2.2, p. 40 | Typical defects (off-by-one) | "where implemented boundaries are misplaced to positions above or below their intended positions or are omitted altogether" |
| 4.2.2, p. 40 | 2-value BVA | "for each boundary value there are two coverage items: this boundary value and its closest neighbor belonging to the adjacent partition" |
| 4.2.2, p. 40 | 3-value BVA | "for each boundary value there are three coverage items: this boundary value and both its neighbors" |
| 4.2.2, p. 40 | The `x ≤ 10` written as `x = 10` example | "if the decision “if (x ≤ 10) …” is incorrectly implemented as “if (x = 10) …”, no test data derived from the 2-value BVA (x = 10, x = 11) can detect the defect. However, x = 9, derived from the 3-value BVA, is likely to detect it." |

Not used: the syllabus's release notes say "in 4.2.1 added that invalid equivalence partitions should be tested in isolation to avoid defect masking", but section 4.2.1 of this file does not contain that sentence. The draft states one invalid value per test as practice, without citing the syllabus.

## Test runners and mutation testing

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://vitest.dev/api/test (same text in https://raw.githubusercontent.com/vitest-dev/vitest/main/docs/api/test.md) | `test.each` runs the same test with different values, and puts them in the name | "Use `test.each` when you need to run the same test with different variables."; "You can inject parameters with [printf formatting]" |
| https://playwright.dev/docs/test-parameterize | Playwright tests can be parameterized; each needs a unique name | "You can either parameterize tests on a test level or on a project level."; "multiple tests as long the test name is unique" (sic) |
| https://stryker-mutator.io/docs/mutation-testing-elements/supported-mutators/ | Stryker's boundary mutants | Equality Operator table: "LessThanBoundary a < b a <= b"; "LessThanEqualBoundary a <= b a < b" |

## Dropped

- Ministry of Testing glossary, https://www.ministryoftesting.com/software-testing-glossary/boundary-value-analysis: returned a Cloudflare challenge page, not the content. Not cited.
- ISTQB glossary (glossary.istqb.org): not fetched in the time available. Not cited.
- Lee Copeland, A Practitioner's Guide to Software Test Design (2004): not available online to check. The ISTQB syllabus lists it in its references for test techniques; the draft does not quote or cite it.

## Not from sources

The three AI habits (testing the middle of a range, copying the code's constants, missing the invalid side) and the "moving the expected value" behaviour are stated as practice, with links to the site's own pages (Tests from requirements, No tests removed or skipped, Write testable requirements). No outside source was fetched for them.

Also stated as practice, not from a fetched source: the places boundaries hide (amounts in cents, string lengths, list sizes, dates, time zones, limits that reset each day), and the advice to use 2-value BVA by default and 3-value BVA where risk is high. The syllabus only says 3-value BVA "is more rigorous than 2-value BVA".

## Lab examples

quality-golden-path at the pinned commit cac8b1a5fdaaf6f20944b9e493f7b1dbacb50486: `requirements/daily-transfer-limit.md` (lines 20-38), `requirements/transfer-maximum.md` (lines 16-23), `requirements/customer-id.md` (lines 10-25), `tests/transfer-limit.test.ts` (lines 11-40 and 109-126), `tests/transfer-api.test.ts` (lines 94-114 and 183-207), `tests/transfer-limit.property.test.ts` (line 13), `src/transfer-limit.ts` (lines 70-74), `tests/money.ts`, `e2e/transfer-day.e2e.ts` (lines 31-40).
