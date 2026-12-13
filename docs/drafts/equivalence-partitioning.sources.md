# Sources for "Equivalence partitioning" and "Write equivalence partition tests"

Every source was fetched on **2026-12-13**. Each quote below was checked word for word against the fetched text (the PDF was converted to text with macOS PDFKit and whitespace normalised; the Vitest page was fetched with curl as Markdown). Quotes are short and exact.

## ISTQB Certified Tester Foundation Level Syllabus v4.0.1

URL: https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf (v4.0.1, dated 2024-09-15, 78 pages).

| Section | Claim in the draft | What the source says |
|---|---|---|
| 4.2.1, p. 39 | Elements of a partition are expected to be processed the same way | "based on the expectation that all the elements of a given partition are to be processed in the same way by the test object" |
| 4.2.1, p. 39 | One test per partition is enough | "Therefore, one test for each partition is sufficient." |
| 4.2.1, p. 39 | Partitions for outputs, configuration, internal, time-related values and interface parameters too | "including inputs, outputs, configuration items, internal values, time-related values, and interface parameters" |
| 4.2.1, p. 39 | No overlap, not empty | "The partitions must not overlap and must be non-empty sets." |
| 4.2.1, p. 40 | Partitioning is often complicated, so take care | "understanding how the test object will treat different values is often complicated" |
| 4.2.1, p. 40 | Valid and invalid partitions | "A partition containing valid values is called a valid partition. A partition containing invalid values is called an invalid partition." |
| 4.2.1, p. 40 | Teams define valid and invalid differently | "The definitions of valid and invalid values may vary among teams and organizations." |
| 4.2.1, p. 40 | 100% EP coverage includes invalid partitions | "test cases must exercise all identified partitions (including invalid partitions) by covering each partition at least once" |
| 4.2.1, p. 40 | Each Choice coverage, for several sets of partitions | "The simplest coverage criterion in the case of multiple sets of partitions is called Each Choice coverage (Ammann 2016)."; "Each Choice coverage requires test cases to exercise each partition from each set of partitions at least once." |
| 4.2.1, p. 40 | Each Choice does not cover combinations | "Each Choice coverage does not take into account combinations of partitions." |
| 4.2.4, p. 42 | Defect masking, defined | "Testing only one invalid transition in a single test case helps to avoid defect masking, i.e., a situation in which one defect prevents the detection of another." |
| Release notes (end of file) | v4.0.1 meant to add the same advice to EP | "in 4.2.1 added that invalid equivalence partitions should be tested in isolation to avoid defect masking" |

Note: as the boundary value sources file also found, section 4.2.1 of this file does not contain the sentence the release notes describe. The draft quotes the definition from 4.2.4, and says the release notes meant to add the advice to EP. It does not claim section 4.2.1 says it.

## Vitest

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://vitest.dev/api/test (same text in https://raw.githubusercontent.com/vitest-dev/vitest/main/docs/api/test.md, lines 738-739) | `test.each` runs the same test with different values, and can put them in the name | "Use `test.each` when you need to run the same test with different variables."; "You can inject parameters with [printf formatting]" |

## Dropped

- ISTQB glossary (https://glossary.istqb.org/en_US/term/equivalence-partitioning): returns a JavaScript app shell with no term text when fetched. Not cited.
- Ammann and Offutt, Introduction to Software Testing (2016), cited by the syllabus for Each Choice coverage: not available online to check in the time. Not cited directly.
- Wikipedia, "Equivalence partitioning": fetched, but not the kind of source this site cites. Not used.

## Not from sources

The four AI habits (testing only the valid partition, merging invalid partitions, taking partitions from the code, being good at listing partitions when asked) are stated as practice, with a link to the site's Tests from requirements page. No outside source was fetched for them.

Also stated as practice: partitions hiding inside a valid range (amounts with and without cents, lists, dates), splitting when the code may take another path, partitioning outputs to find missing inputs, one generator per partition in property-based testing, and the "delete a branch, see which row fails" check.

## Lab examples

quality-golden-path at the pinned commit d7390c67de3fb9c4dd8fa84bcc9ab4f130a82bdc: `requirements/daily-transfer-limit.md` (lines 20-26), `requirements/transfer-maximum.md` (line 14), `requirements/customer-id.md` (lines 10-26), `tests/euros.test.ts` (lines 5-19), `requirements/daily-transfer-limit.md` (lines 30-40), `tests/transfer-limit.test.ts` (lines 53-64), `tests/transfer-api.test.ts` (lines 94-106 and 125-159), `src/transfer-limit.ts` (lines 60-64), `src/transfer-api.ts` (line 63).
