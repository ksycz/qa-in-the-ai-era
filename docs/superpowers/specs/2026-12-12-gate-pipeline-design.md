# Quality gate as a pipeline: design

## Why
The "gate in the golden path" section on `/quality-gates` shows seven equal cards in a list. The gate doesn't run as a list: two Stage 0 jobs start at once, Stage 1 waits for New packages, Smoke waits for Stage 1, End to end waits for Smoke, Evidence runs at the same time as Smoke and End to end, and the gate waits for all of them. Readers should see that order at a glance, the way GitHub Actions shows it, together with what each stage checks.

## Approaches considered
- **A. A small diagram on top, details below.** The eye jumps between the diagram and the details, and the diagram is too small on phones.
- **B. Left-to-right pipeline of cards joined by arrows, details inside each card (chosen).** It looks like GitHub Actions. Each card lists its checks and test types one under another, so the cards stay narrow.
- **C. Vertical line with details beside each stop.** It reads like a list. It was first chosen, then dropped for B once the owner chose to put the details inside the cards.

## Design (approved by the owner)
- **Wide screens:** columns from left to right. A job's column is the length of its longest `needs` chain in the golden path's `quality.yml`, so nothing is placed by hand. Jobs in the same column are stacked.
- **Side job:** a job that only the gate waits for, and that doesn't start at once, goes in a row under the main line. It spans the columns of the jobs it runs at the same time as, and has a dashed border. Today that's Evidence.
- **The gate** is the last card, dark, titled "gate" with "can this PR merge?".
- **Arrows** join each card to the next column, as in the mockup. Exact `needs` lines aren't drawn one by one.
- **Each card** shows:
  - the stage title;
  - a short note on when it starts, worked out from `needs`: "starts at once", "after New packages", "after Stage 1", "after smoke", or for the side job "after Stage 1, at the same time as Stages 2 and 3";
  - its checks, one per line;
  - "Tests here" with one test type per line. Test types that fit but aren't in the lab yet (`gateFit`) come last, in muted italics, reading "<type>, fits here".
- **Links:** a check links to its guide where the page already maps one. A test type links to its card.
- **Stage titles:** the side job's title loses its "Beside Stages 2–3 ·" prefix on the card, because the note says when it runs. Other titles stay as the lab names them.
- **Phones (860 px wide or less):** one column, in running order, with a "↓ after …" note between cards. The side job comes right after the card it starts after, with its note.
- **Accessibility:** one ordered list in running order. The notes are real text, so a screen reader hears the flow. The arrows are decorative (`aria-hidden`). The lists keep the labels the specs use today: "Checks", "Runs in this stage" (shown as "Tests here", with that accessible name) and "Fits here, not in the lab yet".

## Not included
Animation, click-to-open details, drawing every `needs` line, and any change to the lab.

## Tests first
- **Unit tests** that turn `needs` into columns, the side row and the end card, plus the start notes. Use the fixture and small made-up graphs, including an unknown `needs` name and a cycle, which should fail the build.
- **End-to-end tests:** the order and notes on `/quality-gates`, the lists in each card, the columns on a wide screen, and one column on a phone.
- **Existing specs:** `quality-gates.spec.ts`, `placement.spec.ts` and `responsive.spec.ts`, updated.

## Left to the builder
Spacing, sizes and the exact CSS, within the site's current style.
