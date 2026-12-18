# Sources for "A guard for the agent: one hook, its rules and its tests"

Every outside source was fetched on **2026-12-18** with `curl` as Markdown (the page URL with `.md` added), and searched for each quote. All five are pages of Claude Code's own documentation on code.claude.com. Quotes are short and exact.

The lab was read from a clone of `ksycz/quality-golden-path` checked out at the pinned commit, `7fa5d3ff52f3b93c65d6b3ad0a2e966275502714`. **Nothing was run**: Node is not installed on the machine this draft was written on, so the lab's tests and Stryker were not run, and no command was fed to the hook. Every number on the page is one the lab recorded.

## Outside sources used

| # | URL | Claim in the draft | Supporting text (verbatim) |
|---|---|---|---|
| 1 | https://code.claude.com/docs/en/hooks | `PreToolUse` runs before a tool call and can block it | "Before a tool call executes. Can block it" (event table) |
| 1 | same | Exit code 2 blocks the tool call | Table "exit code 2 behavior per event", row `PreToolUse`: Can block? "Yes"; "Blocks the tool call" |
| 1 | same | Hooks fire in subagents | "When a subagent calls a tool, tool events such as `PreToolUse` and `PostToolUse` fire the same configured hooks as in the main conversation" |
| 1 | same | Hooks run with your rights | "Command hooks execute shell commands with your full user permissions." |
| 1 | same | Hooks can be switched off in settings | "To temporarily disable all hooks without removing them, set `"disableAllHooks": true` in your settings file." |
| 2 | https://code.claude.com/docs/en/hooks-guide | Deterministic control | "which gives you deterministic control: certain actions always happen rather than relying on the LLM to choose to run them" |
| 2 | same | The tool call arrives as JSON on standard input; the command is in `tool_input.command` | "Claude Code passes event-specific data as JSON to your script's stdin." / example input `{ "tool_name": "Bash", "tool_input": { "command": "rm -rf /tmp/build" }, ... }` |
| 2 | same | stderr becomes the agent's feedback | "stderr becomes Claude's feedback" (comment in the example) |
| 2 | same | Exit code 0 is not an approval | "if you exit 0 from a `PreToolUse` hook, the tool call still goes through the normal permission flow, because exit 0 doesn't approve it" |
| 2 | same | A hook that fails does not block | "With an exit code besides 0 and 2 and no valid JSON output, the action proceeds on most events" (the sentence goes on to name the exception: a hook whose failure is set to block) |
| 2 | same | The docs' example blocks when it can't read its input | `... \|\| { echo "Blocked: can't read hook input" >&2; exit 2; }` |
| 3 | https://code.claude.com/docs/en/permissions | Hooks run before the permission prompt | "PreToolUse hooks run before the permission prompt." |
| 3 | same | `Edit` rules cover every built-in editing tool | "`Edit` rules apply to all built-in tools that edit files." |
| 3 | same | Text matching is not a security boundary | "A Bash rule matches the command text Claude writes" / "so a deny or ask rule covers the invocation Claude usually produces and isn't a security boundary around the program" |
| 3 | same | The three forms a rule doesn't stop | Table "What a Bash rule doesn't match": `/bin/rm -rf build/`, `bash -c 'rm -rf build/'`, `git -C . push origin main` |
| 3 | same | Sandboxing for enforcement that doesn't read text | "For filesystem and network enforcement that doesn't depend on the command text, use sandboxing." |
| 4 | https://code.claude.com/docs/en/sandboxing | Sandboxing isn't a security boundary either | "Bash sandboxing isn't a security boundary." / "To limit what Claude Code itself can reach, run it in a container or virtual machine." |
| 4 | same | Hooks run outside the sandbox | "Command hooks and local MCP servers run outside the sandbox, with the same access you have." |
| 5 | https://code.claude.com/docs/en/settings | The settings file is committed and shared | "Commit `.claude/settings.json` so everyone who clones the repository gets the same permissions, hooks, and plugin settings." |

The permissions page's statement about text matching is about Claude Code's **built-in Bash permission rules**, not about hooks. The draft says so, and applies it to the lab's guard only as the author's reading.

## From the lab (pinned)

`ksycz/quality-golden-path` @ `7fa5d3ff52f3b93c65d6b3ad0a2e966275502714`, the pin in `data/labs.yaml` on 2026-12-18.

| Path | Lines | Used for |
|---|---|---|
| `.claude/settings.json` | 8–20 | The hook entry: `PreToolUse`, matcher `Bash` |
| `.claude/hooks/command-guard.ts` | 16–24 | What the requirements rule can't see (the header comment) |
| same | 86–181 | The 12 rule functions; the rules table's names, reasons and "instead" texts |
| same | 147–155, 183–188 | The `rm-recursive` rule and `isThrowaway` |
| same | 191–204 | How a line is split into parts (`&&`, `\|\|`, `;`, `\|`, line break) |
| same | 207–219 | `checkCommand`; `pipe-to-shell` checked on the whole line |
| same | 226–238 | `hookAnswer`; unreadable input is let through |
| `tests/command-guard.test.ts` | 1–3 | "a guard that blocks normal work gets switched off and then protects nothing" |
| same | 12–104, 107–176 | 89 blocked rows and 66 allowed rows (counted with a script); every safe twin in the rules table is a row here |
| same | 57–61, 135–141 | The `rm` rows on both sides |
| same | 178–187 | Each blocked row asserts the rule, a reason and an "instead" |
| same | 237–239, 242–263 | Five kinds of unreadable input; the hook run as a separate program in a scratch repo |
| `docs/learning/mutation-testing.md` | 21, 27–35, 39–51 | 49 tests; first run 62% (481 mutants: 296 killed, 147 survived, 35 no coverage, 3 timeouts); the five findings; 49 to 119 tests; "All 70 new rows passed on the first run"; second run 82.9% (401 killed or timed out, 63 survived, 20 no coverage); what still survives |
| `docs/learning/claude-code-hooks.md` | 24, 43–46, 58–60 | "Commands a person types in their own terminal are never blocked."; the live checks; the false positive and the agent using its file editor; "honest mistakes"; the planned next step |
| `stryker.config.mjs` | 15–18 | `.claude/hooks/**/*.ts` is mutated |
| `.github/CODEOWNERS` | 18–20 | `.claude/` has a code owner |

### The 173 tests

Counted from the file at the pin: 89 blocked rows + 4 single tests in the first `describe`, 66 allowed rows + 1, 8 in the third `describe` (3 + 5 unreadable inputs), 5 in the fourth (2 + 3). 89 + 4 + 66 + 1 + 8 + 5 = 173. The description of the lab's pull request 43 gives the same number ("# 173 tests").

### The 84.26% score

This number is not in the lab's files. It is recorded in three places:

- The description of the lab's pull request 43: "Mutation testing on the guard: 84.26% for the file."
- The CI log of that pull request, run 48940580034, job "Stage 2 · Evidence", on head commit `4d999c8`: `command-guard.ts |  84.26 |   87.87 |      467 |         4 |         65 |       23 |        4 |` (columns: total, covered, killed, timeout, survived, no coverage, errors) and "Mutation score on changed code: 84.26% · 467 killed, 65 survived".
- The nightly full run on the pinned commit itself, run 49379469993 (2026-12-14): the same row for `command-guard.ts`, and 91.15% for all files.

`git diff 4d999c8 7fa5d3f -- .claude/hooks tests/command-guard.test.ts .claude/settings.json` is empty: the guard and its tests at the pin are the ones that pull request measured.

The check (467 + 4) ÷ 559 = 84.26% is the author's arithmetic: 559 = 467 + 4 + 65 + 23, with the 4 errors left out. That Stryker leaves errors out of the score was **not** checked against Stryker's documentation; it is inferred from the logged numbers.

GitHub keeps Actions logs for a limited time (90 days on this repo, per the lab's README), so the two log links will stop working. The pull request description stays.

The lab's pull request 34 gives the second run as "82.85%"; the learning note rounds it to 82.9%. The page uses the note's figure.

## Claims with no outside source (labelled in the draft)

- The opening scene (an agent runs `git reset --hard`): an illustration, labelled.
- "Three things in this list are worth copying": the author's reading of the lab.
- Why both sides are needed, including the `&&` to `||` example on the `rm` rule: the author's reasoning from reading lines 147–155. It is **not** taken from a mutation report. No surviving or killed mutant was looked up for it.
- "What changes with AI": the author's reasoning, except the two quoted lab lines.
- `/bin/rm -rf …` and `bash -c '…'` get past the guard: the author's reading of the code at the pin (`words[0] !== 'rm'` on line 148; `gitArgs` returns `undefined` unless `words[0] === 'git'` on line 60). No lab test covers either form, and neither was run. Labelled on the page.
- "The controls are the ones the agent's tool can't switch off": the author's reasoning; the published [AGENTS.md vs hooks](../../src/content/guides/agents-md-vs-hooks.mdx) page sources the branch rule and code owner claims.

## Found while reading, and left out of the page

- **The guard's header comment and its code may disagree.** Lines 11–13 of `command-guard.ts` say "a commit message that mentions `git reset --hard` is blocked too". Reading the rule at lines 97–102, `git commit -m "… git reset --hard …"` has the subcommand `commit`, so the rule would not fire, unless the message also contains `;`, `&&` or `|`, which would split it. The test file has the allowed row `git log --grep "reset --hard"`. This was not run. The page therefore does not repeat that example and uses the two false positives that match the code: the pipe-to-shell text (learning note, line 45) and `> requirements/x` in a message (pull request 43). The published how-to shows lines 1–27 of the header as a snippet, so the sentence is visible there.
- **A single `&` is not a separator for the guard.** The split on line 193 has no lone `&`, while Claude Code's own list of separators includes it (permissions page). By reading, `sleep 1 & git reset --hard` would be one part starting with `sleep`. Not run, not on the page.
- **`git --no-pager reset --hard`**: `gitArgs` skips only `-C` and `-c`, so by reading this form is not blocked. Not run, not on the page.

## The lab has moved since the pin

The lab's `main` is at `4d695a3` (2026-12-15), two merges after the pin. Its pull request 80, "the agent guard asks before changing Guild files, publishing or adding packages", changes `command-guard.ts` (254 lines of diff), `.claude/settings.json` and the hooks note, and adds `tests/guard-ask-rules.test.ts`. The nightly full runs on 15, 16 and 17 December passed on that commit.

The page describes the pin. Where it says the hooks on other tools and the "ask" answer are the lab's next step, that is true at the pin and already built on `main`. The pin was **not** changed for this draft. Moving it would shift line numbers under this page and under every other page that shows the guard, and the mutation numbers for the new code would need to be read again.

## Dropped or not used

- Other tools' hooks (GitHub Copilot, Codex): covered and sourced on the published AGENTS.md vs hooks page; not repeated.
- Claude Code's exact rule for how a hook's block shows in each permission mode, and whether hooks run in `bypassPermissions` mode: not found stated in one sentence on the pages fetched, so nothing is claimed.
- Stryker's documentation: not fetched. Mutant states are explained on the published Mutation testing page.


## Update on 2026-12-18: the lab pin moved to ebdbc868dedb5e22c8f6030efa0d84f66e0f9bd8

The page was reread against the new pin, and every snippet range was moved with `npm run check:lab-drift`. Everything above describes the old pin. What changed:

- **Rules that ask** (lab pull request 80): `guild-file`, `publish` and `npm-new-package` return an `ask` verdict; `hookAnswer` answers it with exit code 0 and a JSON decision on stdout. The table on the page is copied from `docs/learning/claude-code-hooks.md`, lines 31-35. The quote about the third answer is from line 15 of the same file.
- **Wiring**: `.claude/settings.json` lines 8-29 have two matchers, `Bash` and `Edit|Write|MultiEdit|NotebookEdit`. There is none for `Read`. The note's "Next" section (lines 74-76) names blocking the reading of secrets and customer data as the next step.
- **Deciding**: `checkCommand` (lines 329-337) collects every rule's verdict; "a block wins over an ask" is its own comment. Unreadable input is let through in `judge` (lines 354-365).
- **Counts, by running the tests at the new pin**: `tests/command-guard.test.ts` has 90 blocked rows, 67 allowed rows and 174 tests; `tests/guard-ask-rules.test.ts` has 153 tests.
- **Mutation score with the ask rules**: 84.86% (729 killed, 86 survived), from `npm run gates` on a laptop on the branch of lab pull request 83, whose guard is the same file as at the pin. It is written in that pull request's description. No CI log was read for it.
- **The commit-message comment** (lab pull request 83): the header now says a message is blocked only when a separator comes before the blocked command. Both cases are test rows.
- **Run against `checkCommand` at the new pin**: `/bin/rm -rf src`, `bash -c 'rm -rf src'` and `sh -c 'git reset --hard'` were allowed; `rm -rf src` was blocked (`rm-recursive`). `npm install left-pad`, `gh release create v1` and `echo x > AGENTS.md` asked; `npx vitest` and `gh pr create --fill` were allowed. The hook was not run inside Claude Code.
- **Not checked again**: the five Claude Code documentation pages. No new claim on the page cites them.
