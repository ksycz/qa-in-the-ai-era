# Roadmap

What is done, what comes next, and what is left out on purpose. The site's [/roadmap](https://testingwithai.dev/roadmap) page is built from this file.

## Done
- Site foundation: design, page templates, lab snippets at pinned commits, search, news, radar and roadmap pages, CI and deploy
- First guide drafted: Mutation testing, plus the Unit and Mutation test types
- Main menu: News (AI + QA) first, then Quality gates, Guides, SRE for QA and Tools radar; Roadmap and About in the footer
- Quality gates tab: the golden path gate stages, a page per gate check, and the test type catalog
- Test types split into functional and non-functional, each showing its place in the test pyramid and in the gate
- News pipeline built: daily search, AI summaries, one rolling pull request for review, duplicate links skipped
- Sub-navigation in every tab, so the sections are visible without scrolling
- Gate check pages published: AGENTS.md vs hooks, Pull request size, New packages and slopsquatting, Secrets and customer data, plus SonarQube quality gates as a ready-made gate
- Regression test type published
- Risk-based testing and service tiers, and How to set up a quality gate in GitHub Actions: published
- Lab drift check: before a lab's pinned commit is bumped, it lists every code excerpt whose lines moved or changed
- Draft preview: the real site with draft pages shown, to see them in the final design before publishing
- Own domain: testingwithai.dev (the old pages.dev address redirects there)
- News pipeline live: runs daily, and calls Claude through workload identity federation, so no Anthropic key is stored anywhere
- Definition of tested: what must be true before a change counts as tested, which items a gate checks and which a person checks, and why quality does not end with the release (published)
- Release and branching strategies for testers: Gitflow, GitHub flow, trunk-based development, semantic versioning, versioning by commit SHA, release trains, feature flags and progressive delivery (published)
- The last two gate check pages: No tests removed or skipped, and No real payment data (published)
- Your first quality gate in GitHub Actions, the absolute basics: what a workflow file is and where it lives, a pull request trigger, one job that installs and runs the tests, reading a red run, and making the check required before merge. A minimal example of its own, built from GitHub's documentation, not from the labs. The existing GitHub Actions guide stays as the next step (published)
- Test types in the stages: API, integration, contract, smoke and end-to-end tests, each with a test-type card, a concept page and a how-to, and shown on the Quality gates pipeline (published)
- Unit tests in the AI era, and a checklist for reviewing unit tests an agent wrote, with the golden path's pull request 9 as the worked example (published)
- Flaky tests in the AI era: agents "fix" flaky tests with retries and sleeps; how to spot that and what to do instead. Covers quarantine as an approved skip (see No tests removed or skipped) and what retries cost in gate time (published)
- Linters: why they matter more when agents write the code, and what else belongs in Stage 1 (formatting, unused code and dependencies, known-vulnerable dependencies, static security analysis, architecture rules). Covers ESLint, typescript-eslint, oxlint, Biome, Ruff and Knip, with radar entries (published)
- Severity, priority, impact and likelihood: what each term means, who sets it, how they differ (a low-severity bug can be urgent), how impact and likelihood make up risk, and how to use them in bug triage and in the gate (published)
- Shift-left and shift-right, and how they work together: testing earlier (requirements review, tests first, checks on every pull request) and testing after release (monitoring, SLOs and error budgets, synthetic checks, feature flags and canary releases, incident reviews that become regression tests). Why you need both, how each feeds the other, and where the Definition of tested and the gate sit between them. Notes that "shift-right" is industry shorthand, not a term in the ISTQB syllabus (published)
- Test techniques section (published): equivalence partitioning, boundary value analysis, decision table testing, state transition testing and property-based testing, each a concept page and a how-to, with Property-based and Boundary value test-type cards. Examples come from the golden path, whose tests gained the missing rows these pages found
- Test techniques, second batch (published): pairwise testing, and exploratory testing and error guessing, each a concept page and a how-to
- QA in fintech (published, Foundations): a concept page and the how-to "Test a payment flow": amounts in minor units, ledger invariants and reconciliation, idempotency, concurrency, payment state machines, cut-off times, provider contracts and safe test data, with the golden path's fintech tests
- DORA for testers (published, Foundations): a concept page and a how-to on preparing for resilience testing, quoted from the regulation on EUR-Lex. Incident deadlines and the TLPT technical standards are not covered yet
- AI challenges in testing (published): one overview page linking the published pages, with the OWASP 2026 LLM and agentic lists

## Next
- SLIs, SLOs and error budgets (SRE for QA, first, a concept page and a how-to): what to measure, how to set a target, how much failure the budget allows, and what happens when it runs out, from the Google SRE book and workbook. The golden path gets the code first: an SLO definition for the transfer service and a tested error budget calculation, so the pages show running code. Then burn-rate alerts, and the rest of SRE for QA, a page per metric and a page about tooling
- Test techniques, next batch: statement and branch coverage
- QA in fintech, the rest: card data and PSD2 strong customer authentication, audit trails, AI decisions under the EU AI Act, accessibility under the European Accessibility Act, and peak-load and failover drills. Several fit the planned "Fintech audits for QA" page on the Audits tab
- Leading quality, in this order, each a concept page and a how-to: (1) rules for agents in the team: what an agent may do alone, what a person reviews, who approves Tier 1 changes, and how agent-written changes are marked; (2) reviewing AI-written tests: does the test come from the requirement, would it fail on a bug, was anything weakened or skipped; (3) DORA metrics from DevOps Research and Assessment: deployment frequency, lead time for changes, change failure rate and recovery time, how QA moves them, and what the DORA reports found about AI-assisted development, from dora.dev; then measuring QA without vanity metrics: escaped defects, change failure rate, time to restore, the mutation score trend, and why test counts and coverage mislead; (4) giving and receiving feedback: the Situation-Behavior-Impact model, feedback on code reviews and on how someone works with agents; (5) hiring QA engineers: structured interviews, a work-sample task, scoring rubrics, and the skills to test for now that agents write code; (6) a one-page test strategy: risk tiers, which gates apply to which tier, what is tested where, and who owns what; (7) release decisions: go or no-go, and who accepts a known risk and how that is written down; (8) reporting to stakeholders: test status and risk in words managers act on; (9) onboarding a new tester: the first 30, 60 and 90 days, including working with agent-written code; (10) 1:1s and coaching: running them, growth plans, and a skills matrix for the team; (11) motivation and psychological safety: why people hide bugs, and blameless culture; (12) working with product before code: example mapping and requirement reviews; (13) learning from escaped bugs: blameless incident reviews, each escape becoming a test or a gate; (14) delegating and saying no: scope, estimates and pushing back on unrealistic dates; (15) owning test debt: flaky tests and quarantine with an owner and an end date; (16) choosing AI testing tools: a pilot with success criteria, and the tools radar; (17) fintech compliance for a lead: the EU's Digital Operational Resilience Act (DORA) and its testing duties, with the QA in fintech guide; (18) career paths for testers: ladders, and the move to QA lead or quality engineer. Theory from the ISTQB Advanced Level Test Management syllabus (managing the team, stakeholder communication), checked against its current version, and from research on teams, interviews and feedback
- A faster quality gate: measure where the pipeline's time goes, then cut it without weakening the gate. Covers caching, running stages in parallel, sharding long suites, cheap checks first so a PR fails fast, running only what a change affects (path filters, affected tests, mutation testing on changed code only), time budgets per stage, and what not to cut. Uses the golden path's own timings as the example
- A guard for the agent: the golden path's command guard hook, its rules, its two-sided tests and the mutation run on it
- Test theory tab: test analysis, test strategy, and a good bug report template
- Audits tab, for testers who audit or are audited: ISO/IEC 27001 (information security), ISO 9001 (quality management) and ISO/IEC 42001 (AI management systems). What each standard asks for, what evidence an auditor looks for, and how a team's tests, gates and logs can serve as that evidence. Worked example: the ai-provenance-action lab, which records which changes were AI-assisted, checks them against a policy and keeps a versioned report as audit evidence
- Playwright MCP: letting an agent drive a real browser, what it is good for in testing, and its risks
- The golden path's own checks on this site's repo: a secrets scan, the new-packages check, the command guard for coding agents, and the pull request size warning
- News: one item per story. The first run brought three items about the same Playwright release from different sites; the pipeline should keep the best source (official release notes first) and drop the rest
- Page ideas from the news: once a week an agent reads the approved news and the existing pages and suggests two or three new pages, each with a reason and sources, in one GitHub issue. It suggests only; a person decides
- The rest of the content: the remaining test types (synthetic checks and the rest of the 19), the other v1 guides (The Golden Path, Quality metrics & dashboard, The AI-assisted workflow, Reviewing AI-written tests, The test pyramid in the AI era, The QA lead playbook, Testing money and transactions, Building a QA agent), a contract testing guide with its own two-service lab, and the tools radar filled in

## Later
- More page ideas, by section (each a concept page and a how-to unless noted):
  - Foundations: test oracles (how a test knows the right answer, and why it is harder when an agent wrote the code); test doubles (stubs, mocks, fakes and spies, and when each hides a bug); designing for testability (seams, dependency injection, clocks and randomness you can control); database migration and upgrade testing; backward compatibility of APIs and data
  - Test techniques: metamorphic testing (when there is no oracle); model-based testing beyond properties; fuzzing; checklist-based testing; use case and scenario testing
  - AI-assisted testing and Testing agents: writing agent instructions that make agents test from the requirement (AGENTS.md, skills, hooks); self-healing tests, when healing helps and when it hides a real bug, with the inspector lab's healer; measuring a test-writing agent (mutation score, a set of known bugs it must catch); prompt injection for testers whose agents read pages, issues or test data; the cost of agents in CI and how to budget it
  - Quality gates: merge queues, a concept page and a how-to: why two green pull requests can break `main` together, how a queue tests each change on top of the ones ahead of it, the `merge_group` trigger the gate needs, "require branches to be up to date" as the simpler option and what it costs when agents open many pull requests, build concurrency and grouping, and what to do when a queued change fails; check first whether a merge queue is available to the labs, since GitHub may limit it to organisation-owned repositories; GitHub rulesets as a gate, a concept page and a how-to: rulesets versus classic branch protection, required reviews and code owners, dismissing stale approvals on new commits, bypass lists (and why an agent's token must never be on one), evaluate mode for trying a rule before enforcing it, organisation-wide rulesets, and keeping the ruleset in the repo as JSON like the golden path's `.github/rulesets/main.json`; it also links to the Audits tab, because rulesets are the evidence that no change skips review; licence checks; software bill of materials (SBOM) and build provenance (SLSA)
  - Test types: security testing in the pipeline (static and dynamic analysis); localisation and internationalisation; disaster recovery and backup restore tests
  - Leading quality: building a quality culture, and what changes when everyone writes tests with agents; the cost and value of test automation, explained to a budget owner; AI adoption in a QA team: what adoption means (who uses which tools, for which tasks, with which rules), and how to measure it without counting prompts or accepted suggestions as success. Usage, then effect on quality (escaped defects, change failure rate, review findings, the mutation score trend), then cost, compared with a baseline from before. Theory from the DORA reports on AI-assisted development and other published research, checked before citing; builds on the DORA metrics and vanity metrics pages in Next
  - Audits: SOC 2 for testers; GDPR and test data; keeping audit evidence longer than CI logs last
  - SRE for QA: observability for testers (logs, metrics and traces that answer test questions)
- Reviewing an agent's pull request: a checklist for the person who approves it, covering what to read first, how to use provenance, and the red flags
- Test data management: synthetic data, fixtures, and keeping real data out of tests
- Testing AI tab: a separate tab for testing the AI features a team ships, apart from the rest of the site, which is about quality when AI writes the code. First pages: evals, LLM-as-judge, hallucination, prompt injection, and prompt testing, with the prompt-testing lab
- Accessibility testing in the gate: automated checks in CI, and what automation misses
- Dependency updates: Renovate and Dependabot, cooldowns and grouping
- Security testing basics for testers: what static analysis, dynamic testing and dependency scanning each catch
- Feature flags as a test concern: flag combinations, cleanup, and testing in production
- A glossary: short definitions with links to the pages that use each term
- Useful agent skills for QA: what skills are (packaged instructions an agent loads when a task needs them), skills worth having in a QA workflow (test-driven development, systematic debugging, verification before saying "done", code and test review), how to write your own QA skill, and the risks of installing other people's skills
- Learning paths: suggested reading orders, such as "new QA lead" or "first agent in the team"
- A writer guide in the repo, so every research writer follows the same rules for sources and examples
- Leaner CI: run only the checks a change needs, so a text-only edit does not wait for the full suite
- News archive: keep older news, and decide whether anything should be removed after about three months
- Semantic search and "Ask the site"
- Newsletter with a weekly summary of the news
- News published without waiting for approval, after an automatic check: a second model reopens each source and checks every claim in the summary. Only items from primary sources (official release notes, vendor pages, papers) that pass every check go straight to the site, with a label saying they were AI-checked, not human-reviewed. Everything else stays in the review PR, and a weekly list of what was published lets the owner spot-check it. Doing this changes the footer's "human-reviewed" wording and the "Left out on purpose" item below
- Light mode
- Visual regression tests: screenshot comparisons of the key pages in CI, so a design change is seen before it ships
- Live-site checks after each deploy: smoke tests against testingwithai.dev (pages load, search works, security headers are served) plus a scheduled synthetic check
- Non-functional testing: performance, load, stress, soak and spike testing, chaos engineering, and the rest (security, accessibility, usability, compatibility, recovery). What each one checks, when it pays off, and where it fits around the gate

## Left out on purpose
- Accounts and comments
- Publishing news without a person approving it
- Coverage targets as a quality signal
