# Sources for "Unit tests in the AI era" and "Review agent-written unit tests"

Every source was fetched on **2026-12-12**. Each claim below was checked against the page text (a fetch with the quote compared). Quotes are short and exact.

## What a unit is, schools, test doubles

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://martinfowler.com/bliki/UnitTest.html | A unit has no fixed size; the team decides | "the team decides what makes sense to be a unit" |
| same | Unit tests are much faster | "expected to be significantly faster than other kinds of tests" |
| same | Sociable (classic) vs solitary (mockist) | Mockists insist on solitary tests; classicists prefer sociable ones (paraphrase of the section "Solitary or Sociable?") |
| https://martinfowler.com/articles/mocksArentStubs.html | Dummy | "Dummy objects are passed around but never actually used." |
| same | Fake | "Fake objects actually have working implementations, but usually take some shortcut" |
| same | Stub | "Stubs provide canned answers to calls made during the test" |
| same | Spy | "Spies are stubs that also record some information based on how they were called." |
| same | Mock | "objects pre-programmed with expectations which form a specification of the calls they are expected to receive." |
| same | Classical style | "The classical TDD style is to use real objects if possible and a double if it's awkward to use the real thing." |
| same | Mockist style | "A mockist TDD practitioner, however, will always use a mock for any object with interesting behavior." |
| same | Mockist tests coupled to implementation | "Mockist tests are thus more coupled to the implementation of a method." |
| https://abseil.io/resources/swe-book/html/ch13.html | Test double definition | "A test double is an object or function that can stand in for a real implementation in a test" |
| same | Prefer real implementations | "A real implementation should be preferred over a test double." |
| same | Fakes | "A fake is often the ideal solution if a real implementation can’t be used in a test." |
| same | State over interaction | "Prefer State Testing Over Interaction Testing" |
| same | Overuse of stubbing | "Overuse of stubbing leads to tests that are unclear and brittle." |
| https://abseil.io/resources/swe-book/html/ch12.html | Brittle test | "a brittle test is one that fails in the face of an unrelated change to production code" |
| same | A test per behaviour | "rather than writing a test for each method, write a test for each behavior" |
| same | Names | "A test's name should summarize the behavior it is testing." |
| same | Given, when, then | "Behaviors can often be expressed using the words \"given,\" \"when,\" and \"then\"" |
| same | Interaction tests more brittle | "Interaction tests tend to be more brittle than state tests" |

## Good unit tests, shapes

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices | Fast, isolated, repeatable, self-checking | "Fast", "Isolated", "Repeatable", "Self-Checking" listed under "Characteristics of good unit tests"; "Milliseconds." |
| same | Arrange, act, assert | "The \"Arrange, Act, Assert\" pattern is a common approach for writing unit tests." |
| same | No logic in tests | "avoid manual string concatenation, logical conditions, such as `if`, `while`, `for`, and `switch`" |
| same | Coverage isn't success | "A high code coverage percentage isn't an indicator of success" |
| same | Stub or mock depends on asserting against it | "You run `Assert` operations against a mock object, but not against a stub." |
| https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications | Trophy advice | "Write tests. Not too many. Mostly integration." (the post credits the line to Guillermo Rauch: "my take on Guillermo Rauch's tweet", re-checked 2026-12-13) |
| https://martinfowler.com/articles/2021-test-shapes.html | Pyramid vs honeycomb/trophy; "unit" is murky | The pyramid says "most testing done as unit tests"; the terms are "rather murky" |
| same | Fail only for useful reasons | "only fail for useful reasons" |

## AI and mutation testing

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://arxiv.org/abs/2410.21136 | LLM test generation mainly captures actual behaviour | "LLM-based test generation approaches mainly capture the actual program behavior" |
| https://arxiv.org/abs/2302.06527 | Median 70.2% statement coverage | "The generated tests achieve a median statement coverage of 70.2% and branch coverage of 52.8%" |
| https://arxiv.org/abs/2308.16557 | Surviving mutants in the prompt; 93.57% | "augmenting prompts with surviving mutants"; "MuTAP achieves a Mutation Score (MS) of 93.57% on synthetic buggy code" |
| https://arxiv.org/abs/2501.12862 | ACH at Meta; 73% accepted | "ACH generates relatively few mutants (aka simulated faults)"; "where engineers accepted 73% of its tests" |
| https://stryker-mutator.io/docs/ | Killed and survived | "If your tests fail then the mutant is killed."; "If your tests passed, the mutant survived." |
| https://stryker-mutator.io/docs/stryker-js/incremental/ | Incremental mode; `--mutate` | "only runs mutation testing on the changed code"; example `npx stryker run --incremental --force --mutate src/app.js` |
| https://vitest.dev/guide/snapshot | Review snapshots; `-u` | "The snapshot artifact should be committed alongside code changes, and reviewed as part of your code review process."; "use the `--update` or `-u` flag" |

## Labs (pinned commits in data/labs.yaml)

| File | Used for |
|---|---|
| quality-golden-path `tests/transfer-limit.test.ts` (076aeb4) | Expected values from the requirement's examples table, `it.each`, requirement ids in `describe` |
| quality-golden-path `.claude/skills/writing-tests/SKILL.md` | Tautological example (`limit - sent - amount`); step 6, break the code to see red |
| quality-golden-path `stryker.config.mjs` | Mutation gate, threshold from `quality.yml` |
| playwright-ai-qa-workflow `vitest.config.ts` (b2dfe22) | "Coverage is a check for gaps in the pricing rules, not a target to chase." |
| playwright-ai-qa-workflow `README.md` (b2dfe22), line 127 and line 198 | CI reports coverage; mutation testing is a later idea | "CI: lint, build, unit tests with coverage"; "Mutation testing of `pricing.ts` with Stryker" … status "Idea". `vitest.config.ts` has no coverage threshold. |
| quality-golden-path pull request 9 (closed, not merged), https://github.com/ksycz/quality-golden-path/pull/9 | REQ-TL-6 text and examples | "Exactly 2,000.00 is allowed; anything above is rejected with reason `SINGLE_TRANSFER_LIMIT`."; examples 2,000.00 allowed, 2,000.01 rejected |
| same, description | Mutation gate result and the three survivors | "mutation on changed code: 75.00% (break at 80%) → FAIL"; "[Survived] EqualityOperator  \"<\" → \"<=\""; survivors for `reason` and `message` |
| same | Tests can't tell the versions apart | "The tests can't tell the two versions apart because they never test the boundary the requirement names." |
| quality-golden-path-pr9 `src/single-transfer-limit.ts` (0d6bbc3), line 13; `tests/single-transfer-limit.test.ts` lines 5-13 | The `<` and the agent's two tests (€100, €5,000; `allowed` only) | Read at the pinned commit |
