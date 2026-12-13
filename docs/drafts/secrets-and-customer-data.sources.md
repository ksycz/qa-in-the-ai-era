# Sources: Secrets and customer data

Every source cited in `secrets-and-customer-data.md`, with the date fetched and the exact claim it supports.
All fetched on **2026-12-11**. Quotes were checked against the page text; where only part of a page was read verbatim, that is said.

## Outside sources (theory and best practices)

| Source | URL | Claim in the draft | Quote that supports it |
|---|---|---|---|
| Anthropic, Claude Code docs: Data usage | https://code.claude.com/docs/en/data-usage | The agent sends its conversation to the model over the network | Section "Local Claude Code: Data flow and dependencies": "This data includes all user prompts and model outputs, encrypted in transit via TLS 1.2+." **Note:** the page does not say file contents or tool results are sent. The draft labels "reading is sharing" as our explanation. |
| Anthropic, Claude Code docs: Data usage (retention) | https://code.claude.com/docs/en/data-usage | The provider keeps the data for a while | Section "Data retention", commercial accounts: "Standard: 30-day retention period". |
| Anthropic, Claude Code docs: How Claude Code works | https://code.claude.com/docs/en/how-claude-code-works | What the agent reads or runs goes into its context | Section "The context window": "Claude's context window holds your conversation history, file contents, command outputs". Combined with the data-usage line "Claude Code sends data over the network", this supports "reading is sharing". Neither page says "sent" and "file contents" in one sentence. |
| Anthropic, Claude Code docs: Settings | https://code.claude.com/docs/en/settings | Deny rules can stop the agent reading `.env` | Section "Edit a settings file": example `permissions.deny` with "Read(./.env)" and "Read(./.env.*)", to "stop it reading `.env` files". |
| Anthropic, Claude Code docs: Hooks | https://code.claude.com/docs/en/hooks | A PreToolUse hook runs before a tool call and can block it; Claude sees the reason | "Before a tool call executes. Can block it"; "A hook that blocks by exiting 2 routes the same way as "deny": Claude sees the stderr message as the denial reason." |
| gitleaks README | https://github.com/gitleaks/gitleaks | What gitleaks finds and where; git mode reads patches; pre-commit; GitHub Action | "Gitleaks is a tool for detecting secrets like passwords, API keys, and tokens in git repos, files" (also via `stdin`); "gitleaks uses the `git log -p` command to scan patches"; "Gitleaks can be implemented as a pre-commit hook directly in your repo"; "as a GitHub action using Gitleaks-Action". Note: the README says gitleaks is "feature complete" (security patches only). |
| GitHub Docs: About secret scanning | https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning | Scans the whole history on all branches, plus issue, PR, discussion text and wikis | "Secret scanning scans your entire Git history on all branches of your repository for hardcoded credentials."; list includes "Titles, descriptions, and comments in pull requests", "Descriptions and comments in issues", "Wikis". |
| GitHub Docs: About push protection | https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection | Blocks supported secrets before they reach the repo; bypass with a reason | Push protection "blocks pushes that contain secrets before they reach your repository"; "anyone with write access to the repository can bypass push protection by specifying a bypass reason." |
| GitHub Docs: Removing sensitive data from a repository | https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository | Revoke or rotate first; rewriting history is not enough; copies persist; rewrite history for data that can't be rotated, such as personal data | "first revoke or rotate the secret"; "the commits with sensitive data may still be accessible elsewhere"; "In any clones or forks", "cached views", "pull requests that reference them"; after revoking "you generally don't need to rewrite repository history"; rewrite for data that "can't be revoked or rotated, such as personal data". |
| gitleaks-action README at e0c47f4f (fetched 2026-12-13) | https://github.com/gitleaks/gitleaks-action | Organisation repos need a licence secret | "`GITLEAKS_LICENSE` (required for organizations, not required for user accounts)" |
| OWASP Secrets Management Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html | Rotate on suspected compromise; short-lived OIDC tokens in CI; dynamic secrets; keep runtime secrets out of pipelines; scope pipeline credentials | 2.4: "Automated rotation must be triggered immediately upon suspected compromise."; 2.4: "Dynamic secrets significantly reduce the blast radius of credential theft."; 3: "authenticate pipelines with short-lived OIDC tokens through workload identity federation instead of stored keys", "keep application runtime secrets out of the pipeline and let the deployed service fetch its own", "scope pipeline credentials to the job and stage that needs them". Only sections 1 to 5.1 were read verbatim; nothing from sections 8 or 9 is cited. |
| OWASP Secrets Management Cheat Sheet (fetched 2026-12-13, from the CheatSheetSeries repo Markdown) | same | Revoke first when a secret may be compromised (set-up-secret-and-data-checks, "If something leaks") | "Explicitly and immediately revoke secrets when they are no longer required, when associated workloads are decommissioned, or upon any suspicion of compromise." |
| GitHub Docs: Removing sensitive data from a repository (fetched 2026-12-13) | https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository | Revoke or rotate first | "If the sensitive data is a secret, such as a password, token, or credential, first revoke or rotate the secret." |
| OWASP Logging Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html | What not to log; remove/mask/sanitise/hash/encrypt; verify sensitive test values are absent | "Data to exclude": "should usually not be recorded directly in the logs, but instead should be removed, masked, sanitized, hashed, or encrypted", bullets "Access tokens", "Authentication passwords", "Encryption keys and other primary secrets", "Bank account or payment card holder data", "Sensitive personal data and some forms of personally identifiable information (PII)"; "Verification": "verify that test values placed in sensitive URL components and form fields are absent" (this bullet is about browser telemetry and session replay; the draft says so); lead line: "Logging functionality and systems must be included in code review, application testing and security verification processes". |
| GDPR, Regulation (EU) 2016/679, EUR-Lex official text (read in the browser pane) | https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679 | Personal data definition; pseudonymised data is still personal; anonymous data out of scope; data minimisation; by design; breach definition; 72 hours | Art. 4(1) "any information relating to an identified or identifiable natural person"; Art. 4(5) pseudonymisation: "can no longer be attributed to a specific data subject without the use of additional information"; Recital 26: pseudonymised data "should be considered to be information on an identifiable natural person", "all the means reasonably likely to be used, such as singling out", "should therefore not apply to anonymous information"; Art. 5(1)(c) "limited to what is necessary"; Art. 25 measures "such as pseudonymisation", principles "such as data minimisation"; Art. 4(12) "unauthorised disclosure of, or access to, personal data"; Art. 33 "not later than 72 hours after having become aware of it". |
| PCI SSC Glossary | https://www.pcisecuritystandards.org/glossary/ | PAN; cardholder data; sensitive authentication data | "At a minimum, cardholder data consists of the full PAN."; SAD "includes, but is not limited to, card verification codes, full track data (from magnetic stripe or equivalent on a chip), PINs, and PIN blocks." |
| PCI SSC FAQ 1533 | https://www.pcisecuritystandards.org/faqs/1533/ | SAD not stored after authorization | "sensitive authentication data must not be stored after authorization even if encrypted" |
| PCI SSC FAQ 1071 | https://www.pcisecuritystandards.org/faqs/1071/ | Mask the PAN when displayed, including logs | "requirement 3.4.1 requires that the PAN be masked when it is displayed (for example, on screens, logs, reports, receipts), unless..." (business-need exception follows) |
| EDPS TechSonar: Synthetic data | https://www.edps.europa.eu/press-publications/publications/techsonar/synthetic-data_en | Definition of synthetic data (generated from original data); needs a privacy assurance assessment | "Synthetic data is artificial data that is generated from original data and a model that is trained to reproduce the characteristics and structure of the original data."; "A privacy assurance assessment should be performed to ensure that the resulting synthetic data is not actual personal data." |
| RFC 2606 | https://www.rfc-editor.org/rfc/rfc2606 | `example.com/.net/.org` reserved as examples; `.test` for testing | Section 3: "second level domain names reserved which can be used as examples" (example.com, example.net, example.org); ".test" is "recommended for use in testing". Updated by RFC 6761. |
| Wikipedia: Luhn algorithm (secondary) | https://en.wikipedia.org/wiki/Luhn_algorithm | Luhn is specified in ISO/IEC 7812-1; designed against accidental errors | "It is specified in ISO/IEC 7812-1."; "It is not intended to be a cryptographically secure hash function; it was designed to protect against accidental errors". |
| Wikipedia: International Bank Account Number (secondary) | https://en.wikipedia.org/wiki/International_Bank_Account_Number | ISO 13616; two letters, two check digits, BBAN up to 30, max 34; MOD 97 per ISO/IEC 7064 | "the international standard ISO 13616"; "up to 34 alphanumeric characters"; BBAN "up to a maximum of 30 alphanumeric characters"; "calculated using MOD-97-10 as per ISO/IEC 7064:2003". |

## Lab examples (ksycz/quality-golden-path @ 58800eb47122fd2a9223253b690dcdb5f546a639)

Read with `gh api "repos/ksycz/quality-golden-path/contents/<path>?ref=58800eb..."`.

| File | Lines | Used for |
|---|---|---|
| `AGENTS.md` | 24–25 | `eur()` for amounts; "Test data is synthetic. Secrets stay out of the repo, fixtures included." |
| `tests/money.ts` | 1–5 | The `eur()` helper |
| `.gitignore` | 8–10 | `.env`, `.env.*` ignored, `.env.example` kept |
| `scripts/secrets-scan.mjs` | 11–21 | gitleaks run locally, SKIP when missing, `--redact` |
| `scripts/data-scan.mjs` | 10–20, 28–34 | Luhn check; card and IBAN patterns (IBAN is shape only, no MOD 97) |
| `.github/workflows/quality.yml` | 20–22, 58, 98–102, 104–111, 129–130, 227 | Read-only token; `persist-credentials: false`; Secrets scan in `cheap`; Stage 1 skipped for docs-only; "No real payment data" in `fast`; the `gate` job counts skipped jobs as passed |
| `scripts/changes.mjs` | 9–18 | What counts as docs-only |
| `.claude/hooks/command-guard.ts` | 1–17 (line 14 quoted) | Guard blocks destructive commands only; no secret or customer-data rules at this commit |
| `.claude/settings.json` | 3–12 | Hook wired to the Bash tool only; no `permissions.deny` |

### Other labs (added after the owner's brief was widened)

| Repo @ commit | File | Lines | Used for |
|---|---|---|---|
| playwright-test-ai-inspector @ dc3cee9dfbaf04803b50bbecfaa0d6afbe213d43 | `ai/shared/redact.mts` | 6–10, 19–29 | Redaction patterns and `redactSecrets()` |
| same | `ai/failure-analyzer/guardrails.test.mts` | 263–267, 287–294 (quoted); 298–312 (twin, described) | Request body to the model carries no planted secrets; plain error text unchanged |
| same | `ai/property/invariants.test.mts` | 68–94 (described) | Planted secrets always removed; idempotent |
| same | `ai/failure-analyzer/suggest.mts`, `report.mts`, `ai/explorer/agent.mts` | suggest 38; report 91, 108 | Confirms `redactSecrets` runs before the prompt and in reports (not quoted) |
| qa-agent-mini @ fc15ba21324128544a7cb93f44519653bbbc4f9d | `test/secrets.test.ts` | 16–24 | Test that no committed file has a key-shaped string |
| same | `.env.example` | 1 | Key name with no value |

Not used: prompt-testing (prompt-injection tests fit the AGENTS.md/hooks or prompt-injection topic better), playwright-ai-qa-workflow and ai-provenance-action (no secret or customer-data handling found by file name). The inspector's fake secret constants (`guardrails.test.mts` lines 226–230, 316–320) are deliberately not reproduced in the draft.

Behaviour checks run on 2026-12-11 with the lab's own regexes on made-up strings (not committed anywhere): an IBAN-shaped string in groups of four with spaces is not flagged; the same in lowercase is not flagged; the same in capitals without spaces is flagged.

Repository setting (not part of the commit): `gh api repos/ksycz/quality-golden-path --jq .security_and_analysis` on 2026-12-11 showed `secret_scanning` and `secret_scanning_push_protection` enabled.

Planned items (Task 1b guards, phase 1 Keychain and log tests) come from the owner's notes, `learning-payments-project-content.md`, section "FILE: slopsquatting-secrets-customer-data.pdf", parts 3 to 6. They are marked as planned in the draft.

## Dropped or not used

| Source | Why |
|---|---|
| PCI DSS v4.0.1 standard PDF (docs-prv.pcisecuritystandards.org) | HTTP 403; not read. So the draft does **not** state the requirement about live PANs in pre-production environments (6.5.5) or test data removal (6.5.6). |
| PCI SSC FAQ 1333 | Loaded, but it is about assessing compliance in test environments, not about test data rules. Not cited. |
| SWIFT IBAN page and registry | HTTP 403; not read. Wikipedia used instead, labelled secondary. |
| ISO/IEC 7812-1 page on iso.org | HTTP 403; not read. Wikipedia used instead, labelled secondary. |
| European Payments Council | HTTP 403; not read. |
| EDPB Guidelines 01/2025 on Pseudonymisation | Only the landing page was readable (consultation version, 2025); the PDF text could not be extracted. Recital 26 covers the point instead. |
| OWASP Secrets Management sections 8 (Detection) and 9 (Incident response) | Only available as a tool summary, not verbatim. Not cited. |
| Luhn patent filing date (1954) | Not supported by the page read. Left out. |
