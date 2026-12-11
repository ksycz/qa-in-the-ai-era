# Roadmap

What is done, what comes next, and what is left out on purpose. The site's [/roadmap](https://qa-in-the-ai-era.pages.dev/roadmap) page is built from this file.

## Done
- Site foundation: design, page templates, lab snippets at pinned commits, search, news, radar and roadmap pages, CI and deploy
- First guide drafted: Mutation testing, plus the Unit and Mutation test types
- Main menu: News (AI + QA) first, then Quality gates, Guides, SRE for QA and Tools radar; Roadmap and About in the footer
- Quality gates tab: the golden path gate stages, a page per gate check, and the test type catalog
- Test types split into functional and non-functional, each showing its place in the test pyramid and in the gate
- News pipeline built: daily search, AI summaries, one rolling pull request for review, duplicate links skipped

## Next
- Risk-based testing and service tiers: how to rate risk, assign tiers, and set stricter gate bars for higher tiers (first in line; research writer started)
- Gate check pages, drafted by research writers with cited sources: AGENTS.md vs hooks, Pull request size, New packages and slopsquatting, Secrets and customer data, then No tests removed or skipped and No real payment data
- Audits tab, for testers who audit or are audited: ISO/IEC 27001 (information security), ISO 9001 (quality management) and ISO/IEC 42001 (AI management systems). What each standard asks for, what evidence an auditor looks for, and how a team's tests, gates and logs can serve as that evidence. Worked example: the ai-provenance-action lab, which records which changes were AI-assisted, checks them against a policy and keeps a versioned report as audit evidence
- How to set up a quality gate in GitHub Actions: stages as jobs, one required check that sums them up, branch rules, skipping what a change doesn't need, and keeping it fast
- Playwright MCP: letting an agent drive a real browser, what it is good for in testing, and its risks
- Test theory tab: test analysis, test strategy, and a good bug report template
- Linters: why they matter more when agents write the code, and what else belongs in Stage 1 (formatting, unused code and dependencies, known-vulnerable dependencies, static security analysis, architecture rules)
- A guard for the agent: the golden path's command guard hook, its rules, its two-sided tests and the mutation run on it
- Sub-navigation in every tab, so the sections are visible without scrolling
- AI challenges in testing: slopsquatting, big pull requests and the other risks that come with agent-written code
- Page ideas from the news: once a week an agent reads the approved news and the existing pages and suggests two or three new pages, each with a reason and sources, in one GitHub issue. It suggests only; a person decides
- Regression test type: reviewed and published
- News pipeline: first live run, once the API keys are added
- More test types: property-based, contract, integration, end to end and synthetic checks
- SRE for QA: a page per metric (SLIs, SLOs, error budgets and more) and a page about tooling
- The other v1 guides: The Golden Path, Quality metrics & dashboard, The AI-assisted workflow, Reviewing AI-written tests, Pitfalls of AI in testing, Building a QA agent, The test pyramid in the AI era, The QA lead playbook, SRE for QA, Testing money and transactions
- The rest of the test-type catalog (19 types), each with code and tools
- The tools radar, filled in
- News pipeline: daily search, AI summaries, one rolling pull request for review
- Contract testing guide with its own two-service lab
- The remaining guides in AI-assisted testing, Testing agents, Quality gates and Foundations

## Later
- A shorter address: qawhenaicodes.pages.dev
- A writer guide in the repo, so every research writer follows the same rules for sources and examples
- Leaner CI: run only the checks a change needs, so a text-only edit does not wait for the full suite
- News archive: keep older news, and decide whether anything should be removed after about three months
- Testing AI systems: evals, LLM-as-judge, hallucination and prompt injection
- Semantic search and "Ask the site"
- Newsletter with a weekly summary of the news
- Light mode
- Visual regression tests: screenshot comparisons of the key pages in CI, so a design change is seen before it ships
- Live-site checks after each deploy: smoke tests against qa-in-the-ai-era.pages.dev (pages load, search works, security headers are served) plus a scheduled synthetic check

## Left out on purpose
- Accounts and comments
- Publishing news without a person approving it
- Coverage targets as a quality signal
