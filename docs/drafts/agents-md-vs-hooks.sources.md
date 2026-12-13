# Sources for "AGENTS.md vs hooks"

All pages fetched on **2026-12-11**. Quotes are short and verbatim from the fetched page unless marked otherwise. Anything a fetch tool returned only as a summary (not verbatim text) is **not used** in the draft and is listed under "Dropped or not used".

## Outside sources used

| # | URL (final, after redirects) | Claim in the draft | Supporting text (verbatim) |
|---|---|---|---|
| 1 | https://agents.md | AGENTS.md is "a README for agents" | "Think of AGENTS.md as a **README for agents**: a dedicated, predictable place to provide the context and instructions" |
| 1 | https://agents.md | Plain Markdown, no required fields | "No. AGENTS.md is just standard Markdown. Use any headings you like." |
| 1 | https://agents.md | Closest file wins; chat prompts override | "The closest AGENTS.md to the edited file wins; explicit user chat prompts override everything." |
| 1 | https://agents.md | Many tools support it (Codex, Jules, Cursor, Copilot coding agent, Gemini CLI, and others) | Tool list on the page |
| 1 | https://agents.md | Stewardship (not in draft body; context) | "AGENTS.md is now stewarded by the Agentic AI Foundation under the Linux Foundation." |
| 2 | https://learn.chatgpt.com/docs/agent-configuration/agents-md (redirected from developers.openai.com/codex/guides/agents-md) | Codex builds one instruction chain at start | "Codex builds an instruction chain when it starts (once per run; in the TUI this usually means once per launched session)." |
| 2 | same | Closer files override | "Files closer to your current directory override earlier guidance because they appear later in the combined prompt." |
| 2 | same | 32 KiB default limit | "stops adding files once the combined size reaches the limit defined by `project_doc_max_bytes` (32 KiB by default)." |
| 3 | https://learn.chatgpt.com/docs/hooks (redirected from developers.openai.com/codex/hooks) | Codex has hooks | "Hooks are an extensibility framework for Codex." |
| 3 | same | Non-managed hooks need review and trust | "Non-managed hooks must be reviewed and trusted before they run." |
| 4 | https://code.claude.com/docs/en/memory | CLAUDE.md locations and load timing | "Claude reads them at the start of every session." / "Files in subdirectories load on demand." |
| 4 | same | Context, not enforcement | "Claude treats CLAUDE.md files and auto memory as context. They aren't enforced configuration." |
| 4 | same | Under 200 lines; length costs adherence | "target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence." |
| 4 | same | Claude Code reads AGENTS.md; import recommended | "Claude Code can read AGENTS.md as your project instructions." / "put an @AGENTS.md import in a CLAUDE.md next to it." |
| 5 | https://code.claude.com/docs/en/hooks | PreToolUse can block | "Before a tool call executes. Can block it" |
| 5 | same | `ask` and `allow` decisions | "On PreToolUse, you can also return "ask" to show the user the normal permission prompt, or "allow" to skip the interactive permission prompt." |
| 5 | same | Matcher picks tools | "Edit\|Write and Edit, Write each match either tool exactly." |
| 5 | same | Hooks run with your rights | "Command hooks execute shell commands with your full user permissions." |
| 5 | same | `CLAUDE_PROJECT_DIR` exists (context for the lab's settings) | exported as environment variable `CLAUDE_PROJECT_DIR` |
| 6 | https://code.claude.com/docs/en/hooks-guide | Deterministic control | "which gives you deterministic control" / "rather than relying on the LLM to choose to run them." |
| 6 | same | Exit codes 0 and 2; stderr feedback | "exit 0 = no decision; the normal permission flow applies" / "exit 2 = block the action" / "stderr becomes Claude's feedback" |
| 6 | same | Other exit codes don't block | "With an exit code besides 0 and 2 and no valid JSON output, the action proceeds on most events." |
| 7 | https://code.claude.com/docs/en/settings | Project settings committed and shared | "Commit .claude/settings.json so everyone who clones the repository gets the same permissions, hooks, and plugin settings." |
| 7 | same | Deny rule for `.env` | `"deny": ["Read(./.env)", "Read(./.env.*)"]` |
| 7 | same | Managed scope above project and user (draft: "In the cloud") | Precedence list: managed, command line, project local, shared project, user |
| 8 | https://code.claude.com/docs/en/permissions | Order deny, ask, allow | "Rules are evaluated in order: deny, then ask, then allow." |
| 8 | same | Allow can't override deny | "An allow rule can't carve an exception out of a deny rule." |
| 9 | https://code.claude.com/docs/en/skills | Skill body loads only when used | "Unlike CLAUDE.md content, a skill's body loads only when it's used, so long reference material costs almost nothing until you need it." |
| 10 | https://code.claude.com/docs/en/sub-agents | Own context, prompt, tools | "Each subagent runs in its own context window with a custom system prompt, specific tool access, and your permission rules." |
| 10 | same | Markdown files in `.claude/agents/` | "Subagents are Markdown files with YAML frontmatter." (location table: `.claude/agents/`) |
| 11 | https://code.claude.com/docs/en/best-practices | Every line costs attention | "every line in it takes a little of Claude's attention on every task, whether it's relevant or not." |
| 11 | same | Guidelines may be judged not to apply | "CLAUDE.md is for guidelines, and Claude is allowed to decide a guideline doesn't apply." |
| 11 | same | Rules without exceptions belong in a hook | "the line is a rule that can't have exceptions, in which case it belongs in a hook." |
| 11 | same | Prune by removing lines | "From there the work is mostly removing lines" |
| 11 | same | Hooks for always/never | "The deterministic kind is for when you want to make sure certain things always happen (or never happen), no matter what the model decides." |
| 12 | https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions | Copilot file locations | "specified in a `copilot-instructions.md` file in the `.github` directory" / "one or more `NAME.instructions.md` files within or below the `.github/instructions` directory" |
| 12 | same | AGENTS.md for Copilot | "You can create one or more `AGENTS.md` files, stored anywhere within the repository." |
| 12 | same | Added automatically | "Instructions are automatically added to requests that you submit to Copilot." |
| 13 | https://docs.github.com/en/copilot/concepts/prompting/response-customization | May not always follow | "Copilot may not always follow your custom instructions in exactly the same way every time they are used." |
| 13 | same | Sent with every message | "Because the instructions are sent with every chat message, they should be broadly applicable to most requests" |
| 13 | same | Not all features support agent/path instructions | agent instructions are "currently not supported by all Copilot features." |
| 14 | https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-hooks | Repository hooks location | "you can define repository hooks in `.github/hooks/*.json`." |
| 14 | same | preToolUse can deny | "can **approve or deny tool executions**." |
| 14 | same | Hooks vs instructions | "Unlike custom instructions, hooks run code rather than asking the model to follow a rule." |
| 15 | https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners | Automatic review requests | "Code owners are automatically requested for review when someone opens a pull request that modifies code that they own." |
| 15 | same | Require code owner review | "Edit your branch protection rule and enable the option "Require review from Code Owners"." |
| 16 | https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches | Required checks | "Required status checks must have a `successful`, `skipped`, or `neutral` status before collaborators can make changes to a protected branch." |
| 16 | same | Force pushes blocked by default | "By default, GitHub blocks force pushes on all protected branches." |

## Claims with no outside source (labelled in the draft)

- "Instruction files go stale silently": the author's reasoning, marked in the draft.
- "A guard that reads text stops honest mistakes, not a determined process": the lab's finding, `ksycz/quality-golden-path` `docs/learning/claude-code-hooks.md` line 46 @ `58800eb`. No outside source verified.

## Dropped or not used

- **Cursor's own docs.** `https://cursor.com/docs/context/rules` and `https://cursor.com/docs/agent/hooks` returned 308 redirects to `https://docs.grok.com/build/agents-window/rules` and `.../hooks`. Those pages name the product "Grok Build" (while using `.cursor/rules` and `.cursor/hooks.json` paths). I could not confirm them as Cursor's documentation, so Cursor rules and Cursor hooks are not described in the draft. Cursor appears only in agents.md's list of tools that read AGENTS.md.
- **Codex hook event list, PreToolUse deny shape, and "Treat tool hooks as a useful guardrail, not a complete enforcement boundary"** (learn.chatgpt.com/docs/hooks): returned only as a model summary of the page tail, not verbatim. Not used.
- **Codex sandbox modes** (read-only, workspace-write, danger-full-access) on learn.chatgpt.com/docs/agent-approvals-security: summary only. Not used.
- **Claude Code hooks reference wording for exit codes** ("Blocking error" / "Non-blocking error"): summary only. The draft uses the verbatim hooks-guide wording instead.
- **https://www.anthropic.com/engineering/claude-code-best-practices**: not fetched; the draft cites the docs page https://code.claude.com/docs/en/best-practices instead.
- **The owner's presentation**: not available; nothing taken from it.

## Lab references (pinned)

- GP = `ksycz/quality-golden-path` @ `58800eb47122fd2a9223253b690dcdb5f546a639`
- PW = `ksycz/playwright-ai-qa-workflow` @ `0a0677e17076840735a2692ad3bf4f217e5f8495`
- IN = `ksycz/playwright-test-ai-inspector` @ `dc3cee9dfbaf04803b50bbecfaa0d6afbe213d43`
- QM = `ksycz/qa-agent-mini` @ `fc15ba21324128544a7cb93f44519653bbbc4f9d`

| Repo | Path | Lines | Status at pin |
|---|---|---|---|
| GP | `AGENTS.md` | 5–7, 9–17, 27–31 | built |
| GP | `CLAUDE.md` | 1–5 | built |
| GP | `.claude/settings.json` | 1–15 | built (matcher `Bash` only) |
| GP | `.claude/hooks/command-guard.ts` | 1–17, 56–62, 186–198 | built (`ask` in the type only, never returned) |
| GP | `tests/command-guard.test.ts` | 75–88, 176–178 | built |
| GP | `docs/learning/claude-code-hooks.md` | 41–46 (built lessons), 58–60 (planned "Next") | built note; describes planned work |
| GP | `.claude/skills/writing-tests/SKILL.md` | 1–19 | built |
| GP | `.github/workflows/quality.yml` | 91–102 (new packages, secrets scan), 224–229 (gate) | built |
| GP | `.github/rulesets/main.json` | 1–29 | a copy for review; enforces nothing itself; live demo uses 0 approvals and no code-owner review |
| GP | `.github/CODEOWNERS` | 1–9 | built; does not cover `.claude/` |
| PW | `CLAUDE.md` | 11, 32–36 | built |
| PW | `.claude/settings.json` | 1–6 | built (deny `Edit`/`Write` on `requirements/**`) |
| PW | `.claude/agents/playwright-test-healer.md` | 40–49 (47–49 the lab's override) | built |
| PW | `docs/reviews/healer-planted-bug.md` | 21–23 | built (one recorded run, 2026-11-17) |
| PW | `.claude/skills/review-generated-test/SKILL.md` | 1–11 | built |
| IN | `AGENTS.md` | 1–5 | built |
| IN | `CLAUDE.md` | 1 | built (`@AGENTS.md` only) |
| IN | `.cursor/rules/project.mdc` | 1–6 | built; what `alwaysApply` means in Cursor is not verified against Cursor docs (see Dropped) |
| IN | `.mcp.json`, `.cursor/mcp.json` | whole files (8 lines each) | built; same server declared twice |
| QM | `CLAUDE.md` | 32 | built |
| QM | `src/agent-steps.ts` | 20–32 | built |
| QM | `src/browser.ts` | 41–46 | built |
| QM | `RESULTS.md` | 23–24 | built (results table rows for steps 10a and 10b) |

Planned only (owner's notes, Task 1b and 1c; not in the repo at the pin): hooks on `Read`/`Edit`/`Write`, the `ask` answer, rules `secret-file`, `secret-print`, `guild-file`, `npm-new-package`, `customer-data-read`, `customer-data-write`, `publish`, the keychain-held database password, and the audit-log, Stop and SessionStart hooks.

## Added after the review (fetched 2026-12-13)

| URL | Claim | Supporting text (verbatim) |
|---|---|---|
| https://code.claude.com/docs/en/memory | Claude Code reads `AGENTS.md` only when there is no `CLAUDE.md`; from v2.1.277 | "By default, Claude reads `AGENTS.md` only when you have no `CLAUDE.md` in your working directory or above it." / "Reading `AGENTS.md` directly requires Claude Code v2.1.277 or later." |
| https://code.claude.com/docs/en/permissions | `Edit` rules cover every built-in editing tool; a `Write(path)` rule doesn't match | "`Edit` rules apply to all built-in tools that edit files." / "use `Edit(docs/**)` in place of `Write(docs/**)`." |
| https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions | Copilot can use a root `CLAUDE.md` or `GEMINI.md` instead of `AGENTS.md` | "Alternatively, you can use a single `CLAUDE.md` or `GEMINI.md` file stored in the root of the repository." |

These also support the same claims on `set-up-agents-md-and-hooks.mdx`.
