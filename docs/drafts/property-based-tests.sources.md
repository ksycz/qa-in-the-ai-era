# Sources for "Property-based tests" and "Write property-based tests"

Every source was fetched on **2026-12-13**. Each quote below was checked word for word against the page text fetched with `curl` (HTML tags stripped, white space collapsed). fast-check quotes come from the stable 4.x docs (v4.fast-check.dev), because the lab pins fast-check 4.3.0; fast-check.dev now shows the 5.x preview. Quotes are short and exact.

## The idea

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://www.cs.tufts.edu/~nr/cs257/archive/john-hughes/quick.pdf | QuickCheck (Claessen and Hughes, 2000) is where the idea comes from | "QuickCheck is a tool which aids the Haskell programmer in formulating and testing properties of programs." |
| same (first page: "ICFP'00, Montreal, Canada", "Copyright 2000 ACM") | Published in 2000; the tester controls the distribution of generated data | "We have chosen to put distribution under the human tester's control" |
| https://v4.fast-check.dev/docs/introduction/why-property-based/ | Example tests find only the bugs their writer thought of | "places the responsibility of identifying bugs solely on the developers writing the tests" |
| https://v4.fast-check.dev/docs/introduction/ | fast-check generates inputs, runs many cases and shrinks failures | "runs your assertion over hundreds of cases and shrinks failures down to the smallest inputs that still reproduces them" |
| https://v4.fast-check.dev/docs/core-blocks/properties/ | The shape of a property: arbitraries, precondition, predicate | "such that precondition(x, y, ...) holds predicate(x, y, ...) is true" |
| https://fsharpforfunandprofit.com/posts/property-based-testing-2/ | Wlaschin's patterns for finding properties | "“Different paths, same destination” “There and back again” “Some things never change”"; "“The test oracle”" |
| https://hypothesis.readthedocs.io/en/latest/ | Hypothesis is the Python library | "Hypothesis is the property-based testing library for Python." |
| https://jqwik.net/ | jqwik is not listed on the site because of its Anti-AI Usage Clause (from version 1.10) | "Mind that starting with version 1.10 jqwik comes with an Anti-AI Usage Clause"; the page quotes "jqwik comes with an Anti-AI Usage Clause" |

## Seeds, replay and run counts

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://v4.fast-check.dev/docs/tutorials/quick-start/read-test-reports/ | The failure report shows the seed, path and shrunk counterexample (example report copied from the docs) | "Property failed after 1 tests { seed: -1819918769, path: \"0:...:3\", endOnFailure: true } Counterexample: [[2,1000000000]] Shrunk 66 time(s)" |
| same | The report gives what you need to replay the failure | "Whenever it reports a failure, fast-check provides to properly re-run the test." |
| https://github.com/dubzzz/fast-check/blob/v4.3.0/packages/fast-check/src/check/runner/configuration/Parameters.ts (read from raw.githubusercontent.com at tag v4.3.0) | 100 runs by default | "Number of runs before success: 100 by default" |
| same | The `examples` option keeps known failing inputs in every run | "It enables users to come with examples they want to test at every run" |
| same | `endOnFailure` skips shrinking | "It makes the run stop at the first encountered failure without shrinking." |
| https://v4.fast-check.dev/docs/configuration/global-settings/ | `configureGlobal` shares settings; a Vitest setup file (`setupFiles`) applies it to all spec files | "The recommended way to share settings across runners is to use configureGlobal"; "Main test frameworks provide ways to connect configureGlobal on all the spec files" |
| https://github.com/dubzzz/fast-check/blob/v4.3.0/packages/vitest/README.md | Install line and `test.prop` | "npm install --save-dev @fast-check/vitest"; "test.prop([fc.string(), fc.string(), fc.string()])" |
| https://hypothesis.readthedocs.io/en/latest/tutorial/settings.html | Hypothesis stops after 100 test cases by default | "By default, Hypothesis will stop after generating 100 test cases." |
| https://hypothesis.readthedocs.io/en/latest/reference/api.html | `derandomize` is for deterministic CI | "which is designed to enable deterministic CI tests rather than reproducing observed failures" |
| https://hypothesis.readthedocs.io/en/latest/tutorial/replaying-failures.html | Hypothesis saves failures and replays them | "When a test fails, Hypothesis automatically saves the failure so it can be replayed later." |
| same | `@example` keeps a known input in every run | "You can think of @example as combining unit-testing with property-based testing." |
| https://github.com/vitest-dev/vitest/releases/tag/v5.2.0-beta.2 (read from the GitHub releases API) | Vitest 5.2 beta adds an `examples` option and shrinking of random values | "Shrink random values of failed tests"; "Add the `examples` test option" |

## Not from a source

The kinds-of-property table merges Wlaschin's patterns with the common names (invariant, round trip, oracle, idempotence, metamorphic, never crashes). The AI section (agents mirroring code, weakened generators, tautological properties) is the site's own reasoning, built on the pages [Tests from requirements](/guides/tests-from-requirements) and [No tests removed or skipped](/guides/no-tests-removed).
