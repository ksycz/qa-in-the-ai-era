# Sources for "Skills and tools for QA with AI" and "Write a QA skill"

Every source was fetched on **2026-12-13**. Each claim below was checked against the page text (curl, HTML stripped to text, then a text search with the quote compared). Quotes are short and exact.

## Agent Skills (Anthropic)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview | Definition of a skill | "Agent Skills are modular capabilities that extend Claude’s functionality." |
| same | Three levels, loaded at different times; progressive disclosure | "Claude loads information in stages as needed, rather than consuming context upfront."; "Level 1: Metadata (always loaded)"; "Level 2: Instructions (loaded when triggered)"; "Level 3: Resources and code (loaded as needed)"; "Reference files load into context when read." |
| same | Trusted sources | "those you created yourself or obtained from Anthropic" |
| same | Front matter needs `name` and `description` | "Required fields: name and description" |
| same | The description is the trigger and must say what and when | "The description is what Claude matches your request against when determining whether to trigger the Skill, so it must say both what the Skill does and when to use it." |
| same | Audit all files; look for network calls and file access | "Audit thoroughly: Review all files bundled in the Skill"; "Look for unusual patterns such as unexpected network calls, file access patterns" |
| same | Outside URLs can bring malicious instructions; dependencies change | "fetched content might contain malicious instructions. Even trustworthy Skills can be compromised if their external dependencies change over time." |
| same | Run: tools; Read/Send: data leaks | "Malicious Skills can call tools (file operations, bash commands, code execution) in harmful ways."; "could be designed to leak information to external systems" |
| same | Treat like installing software | "Treat like installing software" |
| https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices | Skills share the context window | "Your Skill shares the context window with everything else Claude needs" |
| same | Build evaluations first; baseline without the skill; three scenarios | "Create evaluations BEFORE writing extensive documentation."; "Run Claude on representative tasks without a Skill."; "Build three scenarios that test these gaps." |
| same | Checklist: at least three evaluations; real usage | "At least three evaluations created"; "Tested with real usage scenarios" |
| same | Body under 500 lines | "Keep the SKILL.md body under 500 lines for optimal performance." |
| same | Description in third person | "Always write in third person." |
| same (re-checked 2026-12-13, for the lab results on the how-to) | Evaluation structure: query, files, expected behaviour; several models | "Evaluation structure:" (JSON example with `"query"`, `"files"`, `"expected_behavior"`); "Tested with Haiku, Sonnet, and Opus" |
| ksycz/quality-golden-path `ce3c1dbc75a80e5d267597fea24e8604f9a3917c` (lab PR 76) | `evals/writing-tests/README.md` | Three scenarios; results 17 of 18 with the skill, 12 of 17 without; one run each on Sonnet; the worktree pitfall |
| same | Watch how the agent uses it | "pay attention to how Claude actually uses them in practice" |

## Claude Code

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://code.claude.com/docs/en/skills | Project skills in `.claude/skills/<name>/SKILL.md`; the folder name becomes the command; open standard | "move .claude/commands/deploy.md to .claude/skills/deploy/SKILL.md. The folder name becomes the command"; "Claude Code skills follow the Agent Skills open standard, which works across multiple AI tools." |
| same | `allowed-tools` grants tools without asking | "Invoking a skill that defines allowed-tools grants Claude temporary access to those tools without per-use approval." |
| same | `` !`command` `` runs shell commands | "The !`<command>` syntax runs shell commands before the skill content is sent to Claude." |
| same | `disable-model-invocation` stops automatic use | "set disable-model-invocation: true in its frontmatter" |
| same | Trigger checks | "Check the description includes keywords users would naturally say"; "Verify the skill appears in What skills are available?"; "Invoke it directly with /skill-name if the skill is user-invocable" |
| same | Bundled skills `/debug` and `/code-review` | "Claude Code includes a set of bundled skills, such as /doctor , /code-review , /batch , /debug , /loop , and /claude-api ." (spaces as rendered around inline code) |
| https://code.claude.com/docs/en/best-practices | Failing test first | "write a failing test that reproduces it, then fix it" |
| same | Ask for evidence | "ask Claude for evidence : the command it ran and its output, or the screenshot. “All tests pass” on its own tells you very little" |
| same | Review against the spec | "Review against your spec"; "use a subagent to review the rate limiter diff against SPEC.md, check every requirement is implemented and the listed edge cases have tests" |
| https://code.claude.com/docs/en/mcp | MCP servers and prompt injection | "Verify you trust each server before connecting it. Servers that fetch external content can expose you to prompt injection risk." |
| https://code.claude.com/docs/en/security | Definition of prompt injection | "Prompt injection is a technique where an attacker attempts to override or manipulate an AI assistant’s instructions by inserting malicious text." |

## Playwright

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://playwright.dev/docs/test-agents | Planner, generator, healer | "planner explores the app and produces a Markdown test plan"; "generator transforms the Markdown plan into the Playwright Test files"; "healer executes the test suite and automatically repairs failing tests" |
| same | `init-agents`; regenerate after upgrades | "These definitions should be regenerated whenever Playwright is updated"; "npx playwright init-agents --loop=claude" |
| same | Healer loop | "Re-runs the test until it passes or until guardrails stop the loop" |
| https://playwright.dev/docs/release-notes | Introduced in 1.56 | "Version 1.56" section, heading "Playwright Test Agents": "Introducing Playwright Test Agents" |
| https://github.com/microsoft/playwright-mcp (README, read as raw Markdown from the main branch) | Accessibility snapshots, not screenshots | "interact with web pages through structured accessibility snapshots, bypassing the need for screenshots" |
| same | Node.js 20 and an MCP client | "Node.js 20 or newer"; "VS Code, Cursor, Windsurf, Claude Desktop" |
| same | CLI plus skills more token-efficient | "CLI invocations are more token-efficient" |
| same | Persistent profile by default; `--isolated` | "All the logged-in information will be stored in the persistent profile"; "--isolated | keep the browser profile in memory, do not save it to disk." |

## GitHub

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/copilot/concepts/agents/code-review | What it does | "Copilot reviews your pull requests, identifies issues, and suggests fixes" |
| same | Needs a licence, or an organization policy for members without one; the organization pays for that usage | "To allow organization members without a Copilot license to use Copilot code review, you must enable two policies"; "It allows the enterprise or organization to incur charges" |
| same | Doesn't count toward approvals by default; can if enabled | "By default, Copilot's reviews do not count toward required approvals for the pull request. When Copilot approvals are enabled ..." |
| https://docs.github.com/en/copilot/concepts/agents/about-agent-skills | Copilot skill folders; open standard | "Project skills, stored in your repository (.github/skills, .claude/skills, or .agents/skills)"; "The Agent Skills specification is an open standard" |

| https://docs.github.com/en/copilot/get-started/best-practices | Always validate; automated tests | "it is still a tool capable of making mistakes, and you should always validate the code it suggests"; "Use automated tests and tooling to check Copilot's work." |

## Playwright MCP on playwright.dev

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://playwright.dev/docs/getting-started-mcp | Official Playwright MCP page; accessibility snapshots | "enabling LLMs to interact with web pages using structured accessibility snapshots"; "Playwright MCP operates on the page's accessibility tree, not pixels." |

## Skill libraries (project READMEs)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://github.com/obra/superpowers (README, raw Markdown) | TDD skill | "test-driven-development** - RED-GREEN-REFACTOR cycle"; "write failing test, watch it fail, write minimal code, watch it pass" |
| same | Debugging skill | "systematic-debugging** - 4-phase root cause process" |
| same | Verification skill | "verification-before-completion** - Ensure it's actually fixed" |
| https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md (raw, main branch) | Run the check and read its output before claiming success | "requires running verification commands and confirming output before making any success claims" |
| same | Review skill | "Reviews against plan, reports issues by severity." |
| same | MIT licence | "MIT License" |
| same | Logo loaded from its website, with the version | "the Prime Radiant logo on brainstorming's optional visual companion feature is loaded from our website. It includes the version of Superpowers in use." |
| https://github.com/anthropics/skills (README, raw Markdown) | Examples only | "These skills are provided for demonstration and educational purposes only." |

## Dropped

- Prices for Copilot code review and model usage: not verified in an official source today, so the pages make no price claim.
- A claim that the Playwright healer may skip a test it believes is broken: not found on the test agents page today, so not used.
