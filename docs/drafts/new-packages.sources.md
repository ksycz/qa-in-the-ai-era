# Sources for "New packages"

Every source was fetched on **2026-12-11**. Each claim below was checked against the page text (curl plus a text search, or a fetch with the quote compared). Quotes are short and exact.

## Research and term

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://arxiv.org/abs/2406.10279 (also https://arxiv.org/html/2406.10279, v3, 2 Mar 2025) | 576,000 code samples, 16 models, Python and JavaScript | "Using 16 popular LLMs for code generation and two unique prompt datasets, we generate 576,000 code samples in two programming languages" |
| same | At least 5.2% (commercial) and 21.7% (open source) of suggested packages are made up | "the average percentage of hallucinated packages is at least 5.2% for commercial models and 21.7% for open-source models" |
| same | 205,474 unique made-up names | "including a staggering 205,474 unique examples of hallucinated package names" |
| https://arxiv.org/html/2406.10279 (section 5.3) | 43% repeat in all 10 re-runs, 39% never repeat; 500 prompts re-run 10 times | "43% of hallucinated packages were repeated in all 10 queries, while 39% did not repeat at all across the 10 queries." |
| same | 58% repeat more than once in 10 re-runs | "58% of the time, a hallucinated package is repeated more than once in 10 iterations" |
| same (section 5.4) | Only 13.4% of made-up Python names are 1 or 2 edits from a real name | "only 13.4% (10,263 of 76,489) have a Levenshtein distance of 1 or 2" |
| same (section 5.4) | 8.7% of made-up Python names are real JavaScript packages | "8.7% (6,705/76,489) of hallucinated Python packages are valid JavaScript packages" |
| same (section 5.3) | Three of four models spot their own made-up names with more than 75% accuracy | "3 of the 4 models (GPT 4 Turbo, GPT 3.5, and DeepSeek) proved to be highly adept in detecting their own hallucinations with detection accuracy above 75%" |
| https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen | Venue: USENIX Security 2025; author list | Presentation page, 34th USENIX Security Symposium |
| https://mastodon.social/@andrewnez/114302875075999244 (read via https://fosstodon.org/api/v1/statuses/114302875123810927, created 2025-04-08T14:44:20Z) | Nesbitt popularized "slopsquatting" in April 2025 and credited Seth Larson for the name | "Slopsquatting – when an LLM hallucinates a non-existent package name, and a bad actor registers it maliciously." / "Credit to @sethmlarson for the name" |
| https://socket.dev/blog/slopsquatting-how-ai-hallucinations-are-fueling-a-new-class-of-supply-chain-attacks | Second source for the attribution | "coined by PSF Developer-in-Residence Seth Larson and popularized in a …" |
| https://www.lasso.security/blog/ai-package-hallucinations | 2024: an empty package under a repeatedly suggested made-up Python name got more than 30,000 real downloads in three months | "I have decided to upload an empty package by the same name"; "In three months the fake and empty package got more than 30k authentic downloads!" |
| https://genai.owasp.org/llm2026/llm072026-misinformation/ (fetched 2026-12-13; the 2026 list, https://genai.owasp.org/top-10-for-llm-applications-2026/, names it "LLM07:2026 Misinformation") | OWASP LLM07:2026 describes the slopsquatting scenario | "references non-existent (hallucinated) packages"; "A coding assistant recommends a plausible but non-existent package, which an attacker has pre-registered under the hallucinated name" |
| https://attack.mitre.org/techniques/T1195/001/ | Definition of typosquatting | "Adversaries may also employ \"typosquatting\" or name-confusion by choosing names similar to existing popular libraries or packages" |

## Checking a package

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://cheatsheetseries.owasp.org/cheatsheets/NPM_Security_Cheat_Sheet.html | OWASP lists the warning signs (exists, downloads, real repository, very new) as advice against slopsquatting | "Run npm view <package-name> before installing any AI-suggested package to confirm it exists. Check the package download count"; "Be suspicious of packages created very recently with no release history." |
| same | `ignore-scripts` recommended | "add the --ignore-scripts suffix to disable the execution of any scripts by third-party packages"; "Consider adding ignore-scripts=true to your .npmrc project file" |
| https://best.openssf.org/Concise-Guide-for-Evaluating-Open-Source-Software | Similar-name check, more than one maintainer | "Check if a similar name is more popular - that could indicate a typosquatting attack."; "Verify the presence of more than one maintainer, ideally from different organizations" |
| https://scorecard.dev/ | What Scorecard is | "Scorecard assesses open source projects for security risks through a series of automated checks." |
| https://docs.deps.dev/ | deps.dev shows scores, dependencies and vulnerabilities; ecosystems listed | Covers Cargo, Go, Maven, npm, NuGet, PyPI, RubyGems. The Concise Guide also says to "Examine information on https://deps.dev, including its OpenSSF Scorecards score and any known vulnerabilities." |

## npm, pnpm, Yarn, Renovate

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.npmjs.com/cli/v11/using-npm/scripts | `npm install` runs preinstall, install, postinstall | Life Cycle Operation Order, "npm install": "preinstall install postinstall prepublish preprepare prepare postprepare" |
| https://docs.npmjs.com/cli/v11/using-npm/config#ignore-scripts | What `ignore-scripts` does | "If true, npm does not run scripts specified in package.json files." |
| https://docs.npmjs.com/cli/v11/commands/npm-ci | `npm ci` installs exactly the lockfile | "If dependencies in the package lock do not match those in package.json, npm ci will exit with an error, instead of updating the package lock." |
| https://docs.npmjs.com/cli/v11/configuring-npm/package-json#dependencies (fetched 2026-12-13) | A dependency can be an alias, a git URL or a tarball URL, so a name check alone misses where it comes from | "Dependencies can also be identified with a tarball or git URL."; "npm:@scope/pkg@version Custom alias for a package" |
| https://docs.npmjs.com/cli/v11/commands/npm-exec (same text in v12) | `npx` downloads and runs; the prompt is skipped without a terminal or in CI | "When standard input is not a TTY or a CI environment is detected, --yes is assumed. The requested packages are installed to a folder in the npm cache" |
| https://docs.npmjs.com/cli/v11/using-npm/config (also v12) | `min-release-age`, `before`, `save-exact` | "only versions that were available more than the given number of days ago will be installed"; `before`: "only versions that were available on or before the given date are installed"; `save-exact`: "configured with an exact version rather than using npm's default semver range operator" |
| https://github.com/npm/cli/blob/latest/CHANGELOG.md | `min-release-age` added in 11.10; npm 12.0.0 (2026-07-08) blocks dependency scripts | "add min-release-age (#8965)"; "Dependency lifecycle scripts are now blocked by default unless allowed by the root package's `allowScripts` policy." The npm registry shows `latest` = 12.2.3 and 12.0.0 published 2026-07-08. |
| https://docs.npmjs.com/cli/v12/commands/npm-approve-scripts | npm 12 default | "Dependency install scripts are blocked by default." |
| https://github.com/pnpm/pnpm/blob/v10.0.0/pnpm/CHANGELOG.md | pnpm 10 doesn't run dependency scripts by default | "Lifecycle scripts of dependencies are not executed during installation by default!" |
| https://pnpm.io/settings/dependency-resolution | pnpm `minimumReleaseAge` | "minimumReleaseAge defines the minimum number of minutes that must pass after a version is published before pnpm will install it." |
| https://yarnpkg.com/configuration/yarnrc | Current Yarn: `enableScripts` false by default (the default changed during 4.x, so the draft says "current", not "Yarn 4"); `npmMinimalAgeGate` | "If false (the default), Yarn will not execute the postinstall scripts from third-party packages"; "Minimum age of a package version according to the publish date on the npm registry to be considered for installation." |
| https://docs.renovatebot.com/configuration-options/#minimumreleaseage | Renovate waits before proposing an update | "minimumReleaseAge is a feature that requires Renovate to wait for a specified amount of time before suggesting a dependency update." |

## Supply chain frameworks

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://github.com/ossf/s2c2f/blob/main/specification/framework.md | A package cache is a level 1 practice, a deny list level 3; a central registry alone doesn't stop direct installs | ING-2 (L1): "Use an OSS binary repository manager solution"; ING-3 (L3): "Have a Deny List capability to block known malicious OSS from being consumed"; "what if one developer chooses to pull straight from pypi.org or npmjs.com?" |
| https://github.com/ossf/package-manager-best-practices/blob/main/published/npm.md | Private registries: use scopes against dependency confusion | "Only use private registry solutions that support scopes."; dependency confusion "occur[s] when a project relies on private packages from an internal registry" |

## Python

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://pip.pypa.io/en/stable/topics/secure-installs/ | `--require-hashes`, `--only-binary :all:` | "Enable Hash-checking Mode, by passing --require-hashes"; "Disallow source distributions, by passing --only-binary :all:" |
| https://pip.pypa.io/en/stable/cli/pip_install/ | `--only-binary` meaning; `--uploaded-prior-to` | "Do not use source packages."; "Only consider packages uploaded prior to the given value." |
| https://pip.pypa.io/en/stable/news/ | `--uploaded-prior-to` arrived in pip 26.0 (2026-01-30) | "Add `--uploaded-prior-to` option to only consider packages uploaded prior to a given datetime" |
| https://docs.astral.sh/uv/reference/settings/ | uv `exclude-newer` | "Limit candidate packages to those that were uploaded prior to the given date." |
| https://docs.pypi.org/api/json/ | `GET /pypi/<project>/json` | Route documented. The 404 for an unknown project is **observed** (curl on 2026-12-11), not documented. |

## The owner's repos (pinned)

| Repo and commit | Path and lines | Used for |
|---|---|---|
| ksycz/quality-golden-path `58800eb47122fd2a9223253b690dcdb5f546a639` | `scripts/new-dependency.mjs` 16-18, 22-26, 36-45, 47-59 | Name rule, diff against merge-base, "named with a reason", exists on npm |
| same | `.github/workflows/quality.yml` 91-97, 118-120 (also 152-153, 177-178, 201-202) | CI step; `npm ci --ignore-scripts` |
| same | `AGENTS.md` 31 | The rule the agent reads |
| same | `package.json` 34-46 (exact), 47-50 (`overrides` with `^`); `package-lock.json` (lockfileVersion 3) | Exact direct versions, lockfile |
| same | `scripts/new-dependency.mjs` 7-8 | CODEOWNERS would send package.json "to the team and Security, not QA" |
| same | `.github/workflows/quality.yml` 105-110 (`fast` needs only `changes`), 229 (`gate` needs all) | Cheap checks and Stage 1 run in parallel |
| same | `.claude/hooks/command-guard.ts` 168-171 (pipe-to-shell), 196 (`hookAnswer` acts only on `block`) | Shows no package-install rule exists yet |
| ksycz/quality-golden-path `b69d27dd62755431acbfae5225aee6d3cb449f61` (lab PR 68, re-checked after PR 73) | `renovate.json` 10-16, 44-50 | Built: "Wait 3 days before an npm update is proposed.", `"minimumReleaseAge": "3 days"`; "No automerge: every change in this lab is reviewed by a person, a dependency update included.", `"automerge": false`. No Renovate pull request or Dependency Dashboard issue on the repo yet (`gh pr list` and `gh issue list`, 2026-12-13), so the page says "configuration", not that it runs. `ROADMAP.md` line 77 still lists Renovate under "Next" |
| same | `quality.yml` 245-246, 285-286, 315-316 | The same `npm ci --ignore-scripts` step in Evidence, Smoke and End to end |
| ksycz/quality-golden-path (owner's notes, not in the repo) | | Planned. The ask rule, warning signs in the check and `.npmrc` come only from the owner's notes (part 2, "What we decided") |
| ksycz/quality-golden-path | PR 28 "ci: guard removed tests and new packages", merged 2026-11-26 | The PR that added the check |
| ksycz/playwright-test-ai-inspector `dc3cee9dfbaf04803b50bbecfaa0d6afbe213d43` | `ai/dep-gate/gate.mts` 1-8 (thresholds), 134-155 (age and download rules) | Age and download floors |
| same | `ai/dep-gate/registry.mts` 15-17, 36-39 | Registry and download lookups |
| same | `.github/workflows/playwright.yml` 331-352 (job, `needs: changes` only), 349-352 quoted | The gate job installs nothing; other jobs install in parallel |
| same | `.npmrc` 1-3, `app/.npmrc` 1-3 | `ignore-scripts=true` |
| same | `renovate.json` 6-10; `ai/dep-gate/renovate-config.test.mts` 23-31 | 3-day wait, and its test |
| same | `package.json` 42-51 | Uses `^` ranges, so the lockfile pins versions |

The owner's notes (`learning-payments-project-content.md`, "slopsquatting-secrets-customer-data.pdf", parts 2 and 5) were used for structure and the warning-sign list only. Every claim from them was checked against the repo or an outside source above.

## Made-up names used in examples

`fastcheck-money` and `safe-iban-validator`: `https://registry.npmjs.org/<name>` and `https://pypi.org/pypi/<name>/json` both returned 404 on 2026-12-11. Anyone can register them later.

## Dropped or not used

- **BleepingComputer** article on slopsquatting: returned 403, could not verify.
- **The Register** and **BankInfoSecurity** download numbers for the 2024 experiment (15,000+ and 35,000+): seen only in search snippets and they disagree. Used Lasso's own "more than 30k" instead.
- **Seth Larson's own first use of the word**: not found on his blog; his Mastodon posts can't be searched without logging in. The draft says Nesbitt credited him, which is verified.
- **OWASP LLM03:2025 Supply Chain**: doesn't mention made-up packages, so not cited. In the 2026 list the Misinformation page says "the registration of hallucinated package names as a supply-chain vector is covered by LLM04:2026 Supply Chain"; not cited here, as the Misinformation scenario already supports the claim.
- **OWASP LLM09:2025 Misinformation**: replaced by LLM07:2026 Misinformation (2026-12-13).
- **OpenSSF npm Best Practices Guide on install scripts**: the guide has no `ignore-scripts` guidance; cited only for scopes and private registries.
- **The company named in the Lasso write-up**: left out on purpose (the site never names a real company as a user).
- **Vendor tools for package scoring (Socket, Snyk)**: not described, since their product docs weren't fetched. The draft says "commercial tools" generically.
- **`npm view <name> time.created` and `scripts`**: the npm-view docs don't list these fields by name. `time.created` is a field in the registry's package document, and the inspector's `registry.mts` line 27-29 reads it. Kept as commands, with no outside citation.
- **"Largest study so far"** for the Spracklen paper: not verifiable, removed.
- **The etymology of "slop"**: no fetched source defines it, so the draft quotes Nesbitt's "the AI brother of typosquatting" instead.
- **The `expres` typosquat example** from the owner's notes: `expres` exists on both npm and PyPI today, so the draft doesn't use it as an example.
