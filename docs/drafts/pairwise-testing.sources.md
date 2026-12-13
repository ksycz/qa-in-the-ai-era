# Sources for "Pairwise testing" and "Design pairwise tests"

Every source was fetched on **2026-12-13**. Each quote below was checked word for word against the fetched text with a script (the PDFs were converted to text with pypdf and whitespace normalised; the web pages were fetched with curl and the tags stripped; the GitHub files were fetched raw from the `main` branch). Quotes are short and exact.

## ISTQB Certified Tester Foundation Level Syllabus v4.0.1

URL: https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf (v4.0.1, SHA-1 d50705ae37e216f5ba6f5205721338954bbfe2fb, the same file the decision table and boundary value pages cite). Section 4.2.3, PDF p. 41.

| Claim in the draft | What the source says |
|---|---|
| Combinations grow exponentially (stated for decision table rules) | "the number of rules grows exponentially with the number of conditions" |

Note: the Foundation syllabus v4.0.1 has no section on pairwise or combinatorial testing. A search of the text, with all whitespace removed and lowercased (pypdf splits some words), for "pairwise", "combinatorial", "orthogonal" and "allpairs" finds nothing. So it is cited only for the growth of combinations.

## NIST SP 800-142, Practical Combinatorial Testing

URL: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-142.pdf (D. Richard Kuhn, Raghu N. Kacker, Yu Lei, October 2010; SHA-1 00963ee632be20540834058b2b41546781150538). Page numbers are PDF pages.

| Claim in the draft | What the source says |
|---|---|
| 72 platform combinations, all pairs in 10 tests (p. 13) | "a total of 3⋅ 2 ⋅ 2 ⋅ 2 ⋅3 = 72 possible platforms. With only 10 tests" and "all possible pairs of platform components are covered" |
| Interaction rule (p. 11) | "Most failures are induced by single factor faults or by the joint combinatorial effect (interaction) of two factors, with progressively fewer failures induced by interactions between three or more factors." |
| Pairwise is not sufficient (p. 11) | "while pairwise testing is not sufficient, the degree of interaction involved in failures is relatively low" |
| Every failure studied triggered by at most 4 to 6 factors (p. 11) | "all failures could be triggered by a maximum of 4-way to 6-way interactions" |
| Strength is the interaction level t (p. 11) | "the interaction level t in t-way combinations is often referred to as strength" |
| The oracle problem (p. 15) | "testing requires both test data and results that should be expected for each data input" |
| Test counts by strength: 56, 112, 224 against 448 (p. 26) | "the total number of combinations is 2 ⋅ 8 ⋅ 7 ⋅ 2 ⋅ 2 = 448" and the table "t # Tests 2 56 3 112 4 224" |
| Constraints keep invalid combinations out (p. 22, section 3.3.1) | "the following constraint can be used to ensure that invalid combinations are not generated" |
| Sequence covering arrays (contents, section 5) | "5 SEQUENCE-COVERING ARRAYS" |
| Orthogonal array: each t-tuple exactly λ times (p. 68) | "In every N x t subarray, each t-tuple occurs exactly λ times." |
| Hard to fit every combination the same number of times (p. 68) | "it can be very challenging to fit all combinations to be covered into a set of tests exactly the same number of times" |
| Covering array: at least once (p. 68) | "a covering array, which includes all t-way combinations of parameter values, for the desired strength t" and "each t-tuple occurs at least λ times" |

## NIST CSRC project pages

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://csrc.nist.gov/projects/automated-combinatorial-testing-for-software | Most failures come from one or two parameters | "NIST research showed that most software bugs and failures are caused by one or two parameters" |
| same | ACTS is a covering array generator | "ACTS 3.3 is the latest version of the covering array generator" |
| https://csrc.nist.gov/projects/automated-combinatorial-testing-for-software/downloadable-tools | ACTS: t-way coverage and constraints | "generates test sets that ensure t-way coverage of input parameter values; includes support for constraints and variable-strength tests" |

## Microsoft PICT

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://github.com/microsoft/pict (README.md) | One test covers many pairs | "one test case can cover many pairs" |
| https://github.com/microsoft/pict/blob/main/doc/pict.md | Default order 2, `/o` sets it | "By default, PICT generates a pair-wise test suite (all pairs covered), but the order can be set by option ```/o``` to a value larger than two." |
| same | `/o:3` covers all triplets | "when ```/o:3``` is specified, the test suite will cover all triplets of values" |
| same | Random seed option | "/r[:N]   - Randomize generation, N - seed" |
| same | Don't delete invalid rows | "an offending test case may cover other, possibly valid, pairs that would not otherwise be tested" |
| same | Constraint syntax | "IF [File system] = \"FAT\"   THEN [Size] <= 4096;" |
| same | Sub-models with their own order | "Sub-models allow the bundling of certain parameters into groups that get their own combinatory orders." |
| same | One invalid value per test; input masking | "it is important that two out-of-range values do not appear in the same test case" and "\"Input masking\" is a type of problem in test design" |

## Worked example

The transfer example (currency, amount band, customer type, channel; constraint "API only for business") is made up. The golden path lab at d7390c67 has no multi-factor input of this kind. All four requirements files were read: `daily-transfer-limit.md` lists "Currency conversion" as out of scope (lines 42-44) and its rules link amount, sent today and limit in one sum; `transfer-maximum.md` adds one more limit to the same sum; `idempotent-transfers.md` is about repeated keys (state, not independent factors); `customer-id.md` is one input's format.

The tables were checked with a script (the one shown on the how-to page, run with Python 3):

- full product 54; 45 pairs; 45 valid full combinations under the constraint; 44 valid pairs;
- the unconstrained 9-row table (from the L9 orthogonal array, customer column folded to two values) covers all 45 pairs;
- deleting its two "personal, API" rows leaves 7 rows and 6 missing valid pairs: {amount over limit, API}, {amount small, API}, {GBP, small}, {GBP, API}, {USD, over limit}, {USD, API};
- the constrained 9-row table on the page has 0 invalid rows and 0 missing pairs of 44.

## Dropped

- PICT was not run (not installed); the page does not show PICT output.
- ISTQB Advanced Test Analyst syllabus (which covers pairwise) was not used: the task asked to reuse the Foundation URL already cited.
