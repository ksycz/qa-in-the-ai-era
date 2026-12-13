# Sources for "State transition testing" and "Write state transition tests"

Every source was fetched on **2026-12-13**. Each quote below was checked word for word against the fetched text with a script (the PDF was converted to text, the HTML page had its tags stripped, and whitespace was normalised in both). Quotes are short and exact.

## ISTQB Certified Tester Foundation Level Syllabus v4.0.1

URL: https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf (v4.0.1, dated 2024-09-15, 78 pages). Fetched with curl; SHA-1 `d50705ae37e216f5ba6f5205721338954bbfe2fb`, the same file the boundary value sources used, so the text conversion made for those sources (`bva-src/istqb.txt` in the scratch folder) was reused for the quote check. Section 4.2.4 starts on p. 41; the coverage criteria are on p. 42.

| Section | Claim in the draft | What the source says |
|---|---|---|
| 4.2.4, p. 41 | States and valid transitions in a state diagram | "A state diagram models the behavior of a system by showing its possible states and valid state transitions." |
| 4.2.4, p. 41 | Events start transitions; guards qualify them | "A transition is initiated by an event, which may be additionally qualified by a guard condition." |
| 4.2.4, p. 41 | Actions | "may sometimes result in the software taking action" |
| 4.2.4, p. 41 | The transition label | "The common transition labeling syntax is as follows: “event [guard condition] / action”." |
| 4.2.4, p. 41 | The state table: rows, columns | "A state table is a model equivalent to a state diagram. Its rows represent states, and its columns represent events (together with guard conditions if they exist)." |
| 4.2.4, p. 41 | Cells hold the target state and action | "Table entries (cells) represent transitions, and contain the target state, as well as the resulting actions, if defined." |
| 4.2.4, p. 41 | The table shows invalid transitions as empty cells | "In contrast to the state diagram, the state table explicitly shows invalid transitions, which are represented by empty cells." |
| 4.2.4, p. 41 | A test case is a sequence of events | "A test case based on a state diagram or state table is usually represented as a sequence of events" |
| 4.2.4, p. 41 | One test covers several transitions | "One test case may, and usually will, cover several transitions between states." |
| 4.2.4, p. 42 | All states coverage | "To achieve 100% all states coverage, test cases must ensure that all the states are exercised." |
| 4.2.4, p. 42 | Valid transitions (0-switch) coverage | "In valid transitions coverage (also called 0-switch coverage), the coverage items are single valid transitions." |
| 4.2.4, p. 42 | All transitions coverage: every cell is an item | "In all transitions coverage, the coverage items are all the transitions shown in a state table." |
| 4.2.4, p. 42 | All transitions coverage attempts invalid transitions | "test cases must exercise all the valid transitions and attempt to execute invalid transitions." |
| 4.2.4, p. 42 | One invalid transition per test; defect masking | "Testing only one invalid transition in a single test case helps to avoid defect masking, i.e., a situation in which one defect prevents the detection of another." |
| 4.2.4, p. 42 | All states is the weakest | "All states coverage is weaker than valid transitions coverage, because it can typically be achieved without exercising all the transitions." |
| 4.2.4, p. 42 | Valid transitions is the most used | "Valid transitions coverage is the most widely used coverage criterion." |
| 4.2.4, p. 42 | All transitions as a minimum for critical software | "should be a minimum requirement for mission and safety-critical software." |

## Stripe: How PaymentIntents and SetupIntents work

URL: https://docs.stripe.com/payments/paymentintents/lifecycle (the HTML page renders its content with JavaScript, so the text was read from the Markdown version at https://docs.stripe.com/payments/paymentintents/lifecycle.md).

| Claim in the draft | What the source says |
|---|---|
| A `requires_capture` status when authorization and capture are separate | "your PaymentIntent can instead move to `requires_capture`" |
| A guard on cancel | "You can cancel a PaymentIntent before it reaches a `processing` or `succeeded` state." |
| Cancelled is final | "Cancellation invalidates the PaymentIntent for future payment attempts, releases any held funds, and can’t be undone." |

## fast-check 4.x: Model based testing

URL: https://v4.fast-check.dev/docs/advanced/model-based-testing/ (the page says "This documentation is a snapshot of fast-check 4.x").

| Claim in the draft | What the source says |
|---|---|
| `check` says if a command is allowed in the current state | "check(m: Readonly<Model>): boolean : true if the command can be executed given the current state" |
| `run` applies the command to system and model | "run(m: Model, r: RealSystem): void : execute the command on the system and update the model accordingly." |
| `fc.commands` builds the sequences | "to ingest your previously defined commands into fast-check as an arbitrary, you can use the commands arbitrary." |
| Failing sequences shrink | "Unlike the array arbitrary, it can efficiently shrink failing scenarios." |
| `fc.modelRun` runs them | "Apply to any synchronous system" (the line for `modelRun`) |
| `scheduledModelRun` for race conditions | "Can work with asynchronous commands in a scheduled way for a better detection of race conditions" (the line for `scheduledModelRun`) |
| A model simpler than the system | "The model should not be a carbon copy of the system but a simplified representation of it." |
| Don't compare the code to itself | "It's crucial to avoid testing the code by comparing it to itself." |

The lab now has its own model-based property (`tests/send-transfer.test.ts` lines 211-274 at `d7390c67de3fb9c4dd8fa84bcc9ab4f130a82bdc`), so the how-to shows it in place of its earlier sketch. In a copy of the lab at that commit, changing line 40 of `src/send-transfer.ts` to `if (seen && seen.request === request) return seen.answer;` made 10 tests fail in `tests/send-transfer.test.ts` and `tests/transfer-api.test.ts`, the model-based property among them, with the counterexample `[send(k1, 400001, with cents),send(k1, 100, with cents)]`.

## Dropped

- IETF draft "The Idempotency-Key HTTP Header Field": not re-fetched for these pages, so not cited. The lab's own `src/transfer-api.ts` comment refers to it for the 422 status.

## Not from sources

- The card payment table (authorized, captured, refunded, charged back, voided) is a simplified illustration, not any provider's model. Stripe's PaymentIntent statuses do not include refunded or charged back.
- Writing "invalid" in each invalid cell instead of leaving it empty is the drafts' own practice. The syllabus shows invalid transitions as empty cells.
- "1-switch" (pairs of transitions) is mentioned by name only, as something beyond the Foundation syllabus.
- What agents tend to do (test the happy path, fill cells by guessing, open a forbidden transition when fixing a test, copy the code into the model) is the drafts' own observation, not a cited finding.
- The mutation check (10 failing tests, a two-command counterexample) was observed in a local run, not taken from a source.
