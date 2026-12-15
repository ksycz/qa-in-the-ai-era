# Sources for "Mistakes to look for in AI-written tests"

Every source was fetched on **2026-12-15** with curl, converted to text, and each quote checked with an exact text search (spacing normalized from the HTML). The paper follows the same form as the papers already cited in `unit-tests.mdx` and `no-tests-removed.mdx`.

Claims marked **(our run)** come from running the examples, see below. Points under "What changes with AI" are the author's reasoning and are labelled so on the page.

The page doesn't say how often any mistake happens, because no source used here supports a number for this list.

## Quotes and claims

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://arxiv.org/abs/2410.10628 | People's tests have the same kinds of weakness | Abstract: "Comparisons reveal overlaps with human-written tests, raising concerns of potential data leakage from training corpora". First submitted 14 Oct 2024. Only the abstract of v3 (1 Aug 2026) is used. It supports the overlap in test smells, not each mistake on the page; that sentence is the page's own statement |
| same | What a test smell is | Abstract: "test smells, design flaws that undermine readability and maintainability" |
| https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-conditional-expect.md | What the rule is for | "This rule aims to prevent false positive test results by highlighting conditional expect statements." |
| https://github.com/jest-community/eslint-plugin-jest/blob/main/docs/rules/no-conditional-expect.md | It covers `catch` | "if calls to assertion functions like `expect` occur in conditional code such as a `catch` statement, tests can end up passing but not actually test anything" |
| https://vitest.dev/api/expect | Un-awaited `resolves` and `rejects` | "If the assertion is not awaited, the test will be marked as "failed" at the end of the test." |
| https://github.com/mskelton/eslint-plugin-playwright/blob/main/docs/rules/prefer-web-first-assertions.md | Prefer assertions that wait | "the web first assertions will automatically wait for the conditions to be fulfilled" |
| https://abseil.io/resources/swe-book/html/ch12.html | What a test name should say | "A test’s name should summarize the behavior it is testing." |
| https://stryker-mutator.io/docs/mutation-testing-elements/supported-mutators/ | `<=` becomes `<` or `>` | "LessThanEqualBoundary a <= b a < b LessThanEqualNegation a <= b a > b" |
| https://playwright.dev/docs/api/class-page#page-wait-for-timeout | Fixed waits | "Tests that wait for time are inherently flaky." |
| https://vitest.dev/config/sequence | Random order | "it may be useful to track tests that accidentally depend on another test run previously" |
| https://playwright.dev/docs/test-typescript | No type checking | "Note that Playwright does not check the types and will run tests even if there are non-critical TypeScript compilation errors." |

## The runs

Run on 2026-12-15 in a scratch project outside this repo, on Node 22.23.1: Vitest 5.1.2, Playwright 1.66.0 (Chromium), TypeScript 6.0.3, StrykerJS 10.1.1, ESLint 10.17.0, typescript-eslint 8.76.0, `eslint-plugin-playwright` 2.12.3, `@vitest/eslint-plugin` 1.6.28. The test files are in `snippets/ai-test-mistakes/`. The bad test of mistakes 9 and 10 is only in the page: the first doesn't type-check, which is its point, and the second is a diff.

CI doesn't run the snippets; it only type-checks them. `copied-value.bad.test.ts` fails on the correct code in the folder, as the page says.

| # | Bug put into the code or page | Bad, correct code | Bad, bug | Fixed, correct code | Fixed, bug |
|---|---|---|---|---|---|
| 1 | `>=` to `>` | **fails** | passes | passes | fails |
| 2 | the `throw` line removed | passes | passes | passes | fails |
| 3 | page shows €4.99 at €50.00 | passes (10 of 10) | passes (10 of 10) | passes (10 of 10) | fails (10 of 10) |
| 4 | `>=` to `>` | passes | passes | passes | fails |
| 5 | `>=` to `>` | passes | passes | passes | fails |
| 6 | `<= 0` to `=== 0` | passes | passes | passes | fails |
| 7 | page shows €4.99 at €50.00 | passes | fails | passes | fails |
| 9 | page says "Payment not accepted" | passes | passes | passes | fails |
| 10 | `>=` to `>` | passes | passes | the original test, same as 1 | fails |

- **7, no bug:** an extra heading in the page, then a 2-second answer. The bad test failed both times; the fixed one passed both times.
- **8:** the bad file passes in order. Its second test fails alone (`-t`). With `--sequence.shuffle.tests` and seeds 1 to 10, seeds 3 and 9 failed. The fixed file passes in order, and its second test passes alone.

What each tool reported:

- **Stryker, 1:** run on the buggy code, the mutant `>` to `>=` was killed by the bad test.
- **Stryker, 2, 5, 10:** the mutants `if (false)` (2) and `>=` to `>` (5) survived. For 10, run on the correct code, all four mutants on the `return` line survived.
- **Stryker, 4:** with the default settings it stopped with "No tests were executed", because the mock removes the link between the test and `shipping.ts`. With `vitest: { related: false }`, all 10 mutants in `shipping.ts` survived. With the fixed test of mistake 1 added, 6 of 10 were killed, so the mocked test no longer stands out.
- **Stryker, 6:** no mutant turns `<=` into `===`.
- **Coverage:** 5 had 100% of lines, 75% of branches and 66.66% of statements in `shipping.ts`, with line 5 (the rejection) reported. 4 had 0% of `shipping.ts`.
- **ESLint** (the Vitest and Playwright plugins; the Jest plugin was not run, only its docs read)**:** `vitest/no-conditional-expect` on 2; `playwright/prefer-web-first-assertions` on 3 and 7; `playwright/no-wait-for-timeout` on 7; `playwright/no-raw-locators`, switched on by hand, on 7. typescript-eslint's `recommendedTypeChecked`, which has `no-floating-promises`, reported nothing on 3.
- **tsc, 9:** "Object literal may only specify known properties, and 'exact' does not exist in type ...".
- **Forgotten awaits that do fail:** Vitest failed an un-awaited `rejects.toThrow()`. Playwright failed an un-awaited `expect(locator).toHaveText()`, both as the last line and in the middle of a test. It also failed the `isVisible()` example when that was the last line of the test ("Test ended"). With another awaited line after it, as on the page, it passed.
