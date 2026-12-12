# Sources for "Linters when agents write the code" and "Set up linters for agent code"

Every source was fetched on **2026-12-12**. Each claim was checked against the page text (WebFetch with the quote compared, or curl plus a text search). Quotes are short and exact.

## Linters and their neighbours

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://prettier.io/docs/comparison | Formatter for style, linter for bugs | "use Prettier for formatting and linters for catching bugs!"; code-quality rules "are likely to catch real bugs with your code!" |
| https://knip.dev/ | Knip finds unused files, exports, dependencies | "Knip finds and fixes unused dependencies, exports and files." |
| https://github.com/sverweij/dependency-cruiser | Architecture and import rules | "Validate and visualise dependencies. With your rules."; "validates them against (your own) rules" |

## ESLint and typescript-eslint

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://eslint.org/blog/ | Latest is v10.17.0, 11 Dec 2026 | "ESLint v10.17.0 released" (Dec 11, 2026); "We just pushed ESLint v10.17.0, which is a minor release upgrade of ESLint." |
| https://eslint.org/blog/2026/02/eslint-v10.0.0-released/ | v10.0.0 (6 Feb 2026) removed eslintrc | "the eslintrc config system has been completely removed in ESLint v10.0.0."; "`.eslintrc.*` and `.eslintignore` files will no longer be honored." |
| https://eslint.org/docs/latest/use/configure/migration-guide | Flat config file name | Flat config "typically configured in an `eslint.config.js` file"; "has been the default configuration file format since ESLint v9.0.0." |
| https://eslint.org/docs/latest/use/configure/rules | Inline disabling should be restricted | "Disabling ESLint rules inline should be restricted and used only in situations with a clear and valid reason for doing so." |
| same | `noInlineConfig`, `--no-inline-config` | "To disable all inline config comments, use the `noInlineConfig` setting in your configuration file."; "You can also use the `--no-inline-config` CLI option to disable rule comments" |
| same | `reportUnusedDisableDirectives` default | "This setting defaults to `\"warn\"`." |
| same | Reasons after `--` | "Configuration comments can include descriptions to explain why disabling or re-enabling the rule is necessary." |
| https://typescript-eslint.io/getting-started/typed-linting | Type-aware rules and cost | "Some typescript-eslint rules utilize TypeScript's type checking APIs to provide much deeper insights into your code."; small projects: "a negligible amount of time"; `no-floating-promises` named |

## oxlint, Biome, Ruff

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://oxc.rs/docs/guide/usage/linter.html | Rule count | "Oxlint includes more than 885 rules" |
| same | Speed claim (vendor benchmark) | "Our benchmarks show Oxlint is 50 to 100 times faster than ESLint." |
| same | Type-aware linting supported | "supports two backends for type-aware linting"; "Both backends use TypeScript's type system to run checks such as detecting floating promises." |
| same | JS plugins in alpha | JS plugins listed as "alpha", for "compatibility with existing ESLint plugins" |
| same | Run oxlint first, ESLint after | "Run Oxlint first, then run ESLint with overlapping rules disabled."; `eslint-plugin-oxlint` to "disable overlapping ESLint rules while running both"; `@oxlint/migrate` |
| https://biomejs.dev/blog/ | v2.5 (5 Jun 2026) and v2.6 (15 Oct 2026) | "Biome v2.5—500 Lint Rules, Plugin Code Fix, and Cross-File Linting"; "Biome can now load and execute JavaScript plugins to create new lint rules" (developer preview) |
| https://biomejs.dev/analyzer/suppressions/ | Reason required; unused suppressions reported | "It is required, so write something that helps your teammates." |
| https://docs.astral.sh/ruff/ | Ruff rules and speed claim | "An extremely fast Python linter and code formatter, written in Rust."; "Over 900 built-in rules"; "10-100x faster than existing linters (like Flake8) and formatters (like Black)" |
| https://docs.astral.sh/ruff/linter/ | RUF100, unsafe fixes | "To flag unused suppression comments, run Ruff with `--extend-select RUF100`"; "an unsafe fix could lead to a change in runtime behavior" |

## Hooks, CI and code owners

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://code.claude.com/docs/en/hooks | PostToolUse runs after a tool call; Edit\|Write lint example | "`PostToolUse` \| After a tool call succeeds"; "This example runs a linting script only when Claude writes or edits a file" |
| same | Exit code 2 shows stderr to Claude | PostToolUse exit 2: "Shows stderr to Claude; the tool already ran" |
| https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners | Code owners requested automatically | "Code owners are automatically requested for review when someone opens a pull request that modifies code that they own" |
| https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets | Ruleset can require code owner approval | "Optionally, you can choose to require reviews from code owners." |

## Not used

- https://owasp.org/www-community/Source_Code_Analysis_Tools redirected to community.owasp.org and was not read; the SAST row on the concept page is the author's summary instead.

## Radar entries (data/radar.yaml)

| URL | Claim in the entry | What the source says |
|---|---|---|
| https://oxc.rs/blog/2025-06-10-oxlint-stable.html | oxlint stable since 1.0, June 2025 | "The first stable version Oxlint has been released!" (URL dated 2025-06-10) |
| https://github.com/astral-sh/ruff | Used in major open-source projects such as FastAPI and pandas; still 0.x | "Ruff is actively developed and used in major open-source projects like:" (list includes FastAPI, Pandas); install examples use 0.17.7 |
| https://docs.pact.io/ | Pact is code-first, consumer-driven, for HTTP and messages | "Pact is a code-first consumer-driven contract testing tool"; "testing HTTP and message integrations using `contract tests`" |
| https://github.com/oasdiff/oasdiff | oasdiff compares OpenAPI specs and reports breaking changes | "Command-line tool to compare and detect breaking changes in OpenAPI specs." |

Rings are the author's judgement from these sources: Ruff adopt (wide use); oxlint, Biome and Knip trial (stable, with newer features still alpha or preview); Pact adopt (established); oasdiff trial.
