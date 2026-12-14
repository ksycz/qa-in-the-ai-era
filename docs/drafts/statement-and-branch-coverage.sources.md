# Sources for "Statement and branch coverage" and "Measure statement and branch coverage"

Every source was fetched on **2026-12-14**. Each claim below was checked against the source text (curl plus a text search; the syllabus PDF was converted to text and searched). Quotes are short and exact. Only standards, syllabi, official tool docs and the lab repo are used.

## ISTQB Certified Tester Foundation Level Syllabus v4.0.1

URL: https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf (v4.0.1, dated 2024-09-15, 78 pages; SHA-1 d50705ae37e216f5ba6f5205721338954bbfe2fb, the same file the boundary value and decision table pages cite). Section 4.3, pp. 42-43.

| Section | Claim in the draft | What the source says |
|---|---|---|
| 4.3, p. 42 | Why the syllabus covers these two | "Because of their popularity and simplicity, this section focuses on two code-related white-box test techniques" |
| 4.3.1, p. 42 | Statement coverage formula | "Coverage is measured as the number of statements exercised by the test cases divided by the total number of executable statements in the code, and is expressed as a percentage." |
| 4.3.1, p. 42 | At 100%, each defective statement runs | "this means that each statement with a defect will be executed, which may cause a failure demonstrating the presence of the defect" |
| 4.3.1, p. 42 | 100% statement coverage can miss branches | "100% statement coverage does not ensure that all the decision logic has been tested as, for instance, it may not exercise all the branches" |
| 4.3.2, p. 43 | Branches are unconditional or conditional | "Each transfer of control can be either unconditional (i.e., straight-line code) or conditional (i.e., a decision outcome)." |
| 4.3.2, p. 43 | Branch coverage formula | "Coverage is measured as the number of branches exercised by the test cases divided by the total number of branches and is expressed as a percentage." |
| 4.3.2, p. 43 | Conditional branches: if, switch, loops | "Conditional branches typically correspond to a true or false outcome from an “if...then” decision, an outcome from a switch/case statement, or a decision to exit or continue in a loop." |
| 4.3.2, p. 43 | Branch subsumes statement, not vice versa | "Branch coverage subsumes statement coverage. This means that any set of test cases achieving 100% branch coverage also achieves 100% statement coverage (but not vice versa)." |
| 4.3.1 and 4.3.2 | Running code doesn't detect all defects | "exercising a statement with a test case will not detect defects in all cases"; "exercising a branch with a test case will not detect defects in all cases" |
| 4.3.3, p. 43 | Defects of omission | "if the software does not implement one or more requirements, white-box testing may not detect the resulting defects of omission" |
| 4.3.3, p. 43 | Value: an objective measure, information for more tests | "White-box coverage measures provide an objective measurement of coverage and the necessary information to allow additional tests to be generated to increase this coverage" |

## ISTQB Glossary (branch coverage and decision coverage)

The Glossary is a JavaScript app, so curl returns only the app shell. The pages were rendered in a browser on 2026-12-14 and the text read from the page after load. Version shown: ISTQB Glossary, V4.8.2. These quotes could not be re-checked with curl.

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://glossary.istqb.org/en_US/term/branch-coverage | Branch coverage counts branches in the control flow graph | "The coverage of branches in a control flow graph." (Version 2 of the entry) |
| https://glossary.istqb.org/en_US/term/decision-coverage | Decision coverage counts decision outcomes | "The coverage of decision outcomes." (Version 2 of the entry) |
| https://glossary.istqb.org/en_US/term/branch | (context, not quoted on the page) What a branch is | "A transfer of control between two consecutive nodes in the control flow graph of a test item." |

## ISTQB Certified Tester Advanced Level Technical Test Analyst Syllabus v4.0

URL: download "ISTQB CTAL-TTA Syllabus v4.0" from https://istqb.org/certifications/certified-tester-advanced-level-technical-test-analyst-ctal-tta/ (the link is https://istqb.org/?sdm_process_download=1&download_id=3463). v4.0, dated 2021-06-30, 59 pages; SHA-1 552c6a5c3676adfbe1a52311fa57f037c092c8fd. Text extracted with macOS PDFKit. Section 2.3, p. 15.

| Section | Claim in the draft | What the source says |
|---|---|---|
| 2.3, p. 15 | Decision coverage formula (supports "counts decision outcomes") | "Coverage is measured as the number of decision outcomes exercised by the tests divided by the total number of decision outcomes in the test object" |
| 2.3, p. 15 | Often used interchangeably, because the same tests cover both | "Branch testing is often used interchangeably with decision testing, because covering all branches and covering all decision outcomes can be achieved with the same tests." |
| 2.3, p. 15 | With no decisions: 0 of 0 for decisions, 100% for branches | "For programs with no decisions, the definition of decision coverage above results in a coverage of 0/0, which is undefined, no matter how many tests are run, while the single branch from entry to exit point (assuming one entry and exit point) will result in 100% branch coverage being achieved." |
| 2.3, p. 15 | (not on the page) ISO 29119-4 closes the gap | "ISO 29119-4 requires at least one test to be run on code with no decisions to achieve 100% decision coverage" |

## Vitest

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://vitest.dev/guide/coverage | Two providers, v8 is the default | "Both v8 and istanbul support are optional. By default, v8 will be used." |
| same | Install the provider package | "npm i -D @vitest/coverage-v8" |
| same | Run with `--coverage` | "coverage" : "vitest run --coverage" (package.json example) |
| same | One counter per outcome of a decision | The instrumentation example shows "branches: { 1 : [ 0 , 0 ] }" next to "if (id == null )", with the comment "Branch coverage" |
| same | Only imported files are reported by default; use `coverage.include` | "By default Vitest will show only files that were imported during test run. To include uncovered files in the report, you'll need to configure coverage.include" |
| same | Ignore comments | Section "Ignoring Code" shows "/* v8 ignore next */" and "/* istanbul ignore start -- @preserve */" |
| same | HTML report | "html reporter is enabled by default and this works out of the box" |
| https://vitest.dev/config/coverage | Default reporters | coverage.reporter "Default: ['text', 'html', 'clover', 'json']" |
| same | Report folder | coverage.reportsDirectory "Default: './coverage'" |
| same | Thresholds exist (the draft doesn't recommend them as a gate) | "If a threshold is set to a positive number, it will be interpreted as the minimum percentage of coverage required." |

## Stryker

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://stryker-mutator.io/docs/mutation-testing-elements/mutant-states-and-metrics/ | A surviving mutant means a missing test | "When all tests passed while this mutant was active, the mutant survived. You're missing a test for it." |
| same | No coverage state | "The mutant isn't covered by one of your tests and survived as a result." |
| same | Mutation score | "Mutation score detected / valid * 100" |

## The lab (quality-golden-path at 7fa5d3ff52f3b93c65d6b3ad0a2e966275502714)

Read in a clone checked out at that commit. `src/transfer-limit.ts` and `tests/transfer-limit.test.ts` are unchanged from the earlier pin ce3c1db (no diff).

| File and line | Claim in the draft | What it says |
|---|---|---|
| ROADMAP.md line 111 | Coverage as a gate is not planned | "**Code coverage as a gate.** Coverage shows what ran, not what was checked. Mutation score is the gate instead." |
| ROADMAP.md line 76 (Done, row 64) | The report is not a gate; options in the npm script because of the removed-tests check | "No thresholds and not part of `npm run gates`: mutation score stays the gate. The options live in the npm script, not in `vitest.config.ts`, because the removed-tests check reads that file's `include` and `exclude` as the list of test files" |
| package.json line 16 | The `coverage` script: v8, the files Stryker mutates, text and html | "coverage": "vitest run --coverage.enabled --coverage.provider=v8 --coverage.include='src/**/*.ts' --coverage.include='.claude/hooks/**/*.ts' --coverage.include=scripts/payment-data.mjs --coverage.exclude=src/server.ts --coverage.reporter=text --coverage.reporter=html" |
| package.json line 42 | Provider is a dev dependency | "@vitest/coverage-v8": "5.1.1" |
| README.md line 78 | A report for reviewers, not a gate | "A report for reviewers, not a gate: coverage shows what ran, not what was checked, so mutation score stays the gate" |
| scripts/test-guard.mjs line 209 | The removed-tests check stops if `include` or `exclude` is set twice | "throw new Error(`can't read which test files ${config} loads: it sets ${key} more than once`)" |
| src/transfer-limit.ts lines 64-97 | Seven `if` decisions in `decideTransfer` | Lines 64, 67, 77, 82, 88, 91, 97 |
| .claude/hooks/command-guard.ts lines 240-254 | Lines 242-253 read the git branch and run the hook's input and output | "The current git branch where the hook runs"; "Run by Claude Code: only the input and output; every decision is in hookAnswer." |
| src/transfer-api.ts lines 121-123 | Line 123 rethrows an error that isn't a RangeError | "if (error instanceof RangeError) return badRequest(error.message);" then "throw error;" |

## Author's runs (not a published source)

On a clone at 7fa5d3f, after `npm ci --ignore-scripts`:

- `npm run coverage` (whole suite): Statements 97.92% (378/386), Branches 98.52% (333/338), Functions 97.95% (96/98), Lines 97.63% (289/296). The text table lists only `.claude/hooks/command-guard.ts` (uncovered 242-253) and `src/transfer-api.ts` (uncovered 123). `coverage/src/index.html` shows `transfer-limit.ts` at 100%, 22/22 statements and 20/20 branches.
- `npx vitest run tests/transfer-limit.test.ts --coverage.enabled --coverage.provider=v8 --coverage.include=src/transfer-limit.ts --coverage.reporter=text`: Statements 90.9% (20/22), Branches 90% (18/20), Functions 100% (2/2), Lines 90.47% (19/21), uncovered lines 89 and 92. Same result as at ce3c1db.
- The same with `-t "one cent under"`: Branches 65% (13/20), uncovered lines 65, 68, 78, 83, 89, 92, 102.
- Changing `<=` to `<` on line 97 makes the examples table row "sent 0, sends 5,000.00, approved" fail: reasoned from the test table at line 19 (0 + 500000 < 500000 is false, so LIMIT_EXCEEDED); not run.

## Dropped

- ISO/IEC/IEEE 29119-4 (test techniques, including statement and branch testing): paywalled, not opened, so not cited.
- No source was found among standards or official docs for the claim that agents reach high coverage with weak assertions. The draft marks those points as the author's reasoning.
