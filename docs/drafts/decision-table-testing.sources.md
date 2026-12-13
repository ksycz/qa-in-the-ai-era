# Sources for "Decision table testing" and "Write decision table tests"

Every source was fetched on **2026-12-13**. Each quote below was checked word for word against the fetched text with `grep -F` (the PDF was converted to text and whitespace normalised; the Vitest page was fetched with curl as Markdown). Quotes are short and exact.

## ISTQB Certified Tester Foundation Level Syllabus v4.0.1

URL: https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf (v4.0.1, dated 2024-09-15, 78 pages; SHA-1 d50705ae37e216f5ba6f5205721338954bbfe2fb, the same file the boundary value pages cite). Section 4.2.3, p. 41.

| Claim in the draft | What the source says |
|---|---|
| Decision tables are for requirements where combinations of conditions give different outcomes | "Decision tables are used for testing the implementation of requirements that specify how different combinations of conditions result in different outcomes." |
| Conditions and actions are the rows | "When creating decision tables, the conditions and the resulting actions of the system are defined. These form the rows of the table." |
| Each column is a rule | "Each column corresponds to a decision rule that defines a unique combination of conditions, along with the associated actions." |
| Limited-entry tables | "In limited-entry decision tables all the values of the conditions and actions (except for irrelevant or infeasible ones; see below) are shown as Boolean values (true or false)." |
| Extended-entry tables | "in extended-entry decision tables some or all the conditions and actions may also take on multiple values (e.g., ranges of numbers, equivalence partitions, discrete values)." |
| T and F | "“T” (true) means that the condition is satisfied. “F” (false) means that the condition is not satisfied." |
| "–" irrelevant and N/A infeasible | "“–” means that the value of the condition is irrelevant for the action outcome. “N/A” means that the condition is infeasible for a given rule." |
| X for an action | "For actions: “X” means that the action should occur." |
| Full table | "A full decision table has enough columns to cover every combination of conditions." |
| Simplify | "The table can be simplified by deleting columns containing infeasible combinations of conditions." |
| Minimize | "The table can also be minimized by merging columns, in which some conditions do not affect the outcome, into a single column." |
| Coverage items | "In decision table testing, the coverage items are the columns containing feasible combinations of conditions." |
| Coverage formula | "Coverage is measured as the number of exercised columns, divided by the total number of feasible columns, and is expressed as a percentage." |
| Finds gaps in requirements | "It also helps to find any gaps or contradictions in the requirements." |
| Exponential growth | "since the number of rules grows exponentially with the number of conditions." |
| Minimized table or risk-based choice | "a minimized decision table or a risk- based approach may be used." (the hyphen break is in the PDF) |

## Test runner

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://vitest.dev/api/test (same text in https://raw.githubusercontent.com/vitest-dev/vitest/main/docs/api/test.md) | `test.each` runs one test per row, with values in the name through printf formatting | "Use `test.each` when you need to run the same test with different variables."; "You can inject parameters with [printf formatting]" |

## Terms not from the syllabus

The syllabus says "irrelevant", "infeasible", "simplified" and "minimized". It does not use "don't care" or "collapsed". The draft introduces those as common names and does not attribute them to ISTQB.

## Not from sources

- The syllabus says nothing about overlapping rules or a priority order between them. The section on the order of checks, and how a collapsed table can hide it, is stated as practice from the lab example, not from a fetched source. No official source (for example decision table hit policies in the OMG DMN standard) was fetched and checked in the time available, so none is cited.
- The AI habits (inventing actions for silent combinations, marking too much as N/A, collapsing and losing the order, taking actions from the code) are stated as practice, with links to the site's own pages. "Ask, don't guess" is quoted from the lab's `AGENTS.md`, line 9.
- The advice to split tables past four or five conditions is practice, not from the syllabus.
- "Swapping whole statements is not a standard mutation" (how-to, step 6) is stated from experience with the mutation tools the site covers, not from a fetched source.

## Lab examples

quality-golden-path at the pinned commit cac8b1a5fdaaf6f20944b9e493f7b1dbacb50486: `requirements/transfer-maximum.md` (lines 12-14), `requirements/daily-transfer-limit.md` (lines 20-24), `requirements/idempotent-transfers.md` (lines 10-12), `src/transfer-limit.ts` (lines 60-78), `tests/transfer-limit.test.ts` (lines 50-68, 109-142), `AGENTS.md` (line 9).

Checked by running the lab's tests (`npx vitest run tests/transfer-limit.test.ts`) with the checks in `src/transfer-limit.ts` swapped, then restored:

- invalid-amount check and maximum check swapped: 2 tests fail ("rejects an amount that is infinity"; "gives INVALID_AMOUNT, not AMOUNT_TOO_LARGE, for a fractional amount over the maximum").
- a daily-limit rejection moved before the maximum check: 2 tests fail ("gives AMOUNT_TOO_LARGE, not LIMIT_EXCEEDED, when the amount is also over the daily limit"; "rejects a whole amount too large to count exactly as too large").
- a daily-limit rejection moved before the invalid-amount check: 3 tests fail (the infinity row and the two above). "gives INVALID_AMOUNT, not LIMIT_EXCEEDED, for an invalid amount when nothing is left today" passes with this swap.

The eight-row `it.each` test in the how-to (step 5) was run in the lab clone at the pin as a temporary file, then deleted. It passes on the lab's code. With the swaps above it fails: maximum before invalid, R7 and R8; daily limit before maximum, R4; daily limit before invalid, R4, R6 and R8. A four-row test of the collapsed table (amount 0 with room left; 10,000.01 with a 20,000.00 limit; 5,000.01; 5,000.00) passed with all three swaps.

A mutant that breaks only full-table R6 (return `LIMIT_EXCEEDED` before the invalid check when the amount is at most the maximum and over what is left) passed the whole lab Vitest suite: 18 files, 600 tests.
