<div align="center">

# QA in the AI Era

**Metrics, quality gates, test types and agentic testing for QA engineers and QA leads working alongside AI coding agents.**
Every guide ties back to running code in a public lab.

[![ci](https://github.com/ksycz/qa-in-the-ai-era/actions/workflows/ci.yml/badge.svg)](https://github.com/ksycz/qa-in-the-ai-era/actions/workflows/ci.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-3ddc97)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-7cc7ff)](LICENSE-CONTENT)

[**Read the site →**](https://testingwithai.dev) · [Roadmap](ROADMAP.md) · [About](https://testingwithai.dev/about)

</div>

---

## What's inside

| | |
|---|---|
| **Guides** | Long-form pages: mutation testing, the golden path, quality metrics, reviewing AI-written tests, building a QA agent, SRE for QA, testing money… |
| **Test types** | A catalog of test types. Each one says what it is, the question it answers, when to use it, the tools, and what changes with AI, with code. |
| **Tools radar** | Testing tools in Adopt, Trial, Assess and Hold, with the reasons. |
| **News** | Found by a daily search, source checked, summarised by AI from the page, approved by a person in one rolling PR before it appears. |
| **Labs** | Code examples come from [public lab repositories](data/labs.yaml), pinned to an exact commit, so what you read is what ran. |

Code examples are TypeScript first: Playwright, Vitest, Stryker, fast-check, Pact, k6, axe-core and promptfoo.

## Principles

- **AI-assisted, human-reviewed.** AI helps write drafts. A person checks every page before it is published, and each page shows when it was last reviewed.
- **Show it running.** Every claim points at code in a lab, at a pinned commit.
- **No coverage theatre.** Gates that catch bugs (such as mutation score) come before numbers that only look good.

## Run it locally

Requires Node 22 (see [`.nvmrc`](.nvmrc)).

```bash
npm ci
npm run dev
```

Open http://localhost:4321. Search works only on a build:

```bash
npm run build && npm run preview
```

Before opening a pull request:

```bash
npm run check
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload. |
| `npm run build` | Production build, the Pagefind search index, and a broken-link check. No drafts, no fixtures. |
| `npm run build:e2e` | The same build with test fixtures and draft pages, used by the end-to-end tests. |
| `npm run check` | Lint, typecheck, unit tests, both builds and the Playwright and axe tests. |
| `npm run check:labs` | Reports how far each pinned lab commit is behind its repository. |
| `npm run check:lab-drift` | Before a lab bump: lists every code excerpt whose lines moved or changed since the pinned commit, with the new line numbers. Add `-- <lab id>` for one lab. |
| `npm run preview:drafts` | Builds the real site with draft pages shown (no test fixtures) and serves it on port 4321, to see drafts in the final design before publishing. |
| `npm run check:news` | Checks that every news item's source link opens and stays on its own site. |
| `node pipeline/main.ts --seen <file> --dry-run` | Runs the news search locally and prints what it would add (needs `EXA_API_KEY` and, locally, `ANTHROPIC_API_KEY`). |

## Project structure

```text
src/
  content/        guides/ and test-types/ (MDX), news/ (Markdown), schemas.ts
  components/     UI: status lines, gate bars, mutant grids, lab snippets
  layouts/        Base, guide and test-type templates
  pages/          Routes: /, /guides, /test-types, /radar, /news, /roadmap, /about
  lib/            Content queries, lab fetching, link checks, roadmap parser
  fixtures/       Test-only content, built only with FIXTURES=1
data/
  labs.yaml       Lab repositories and their pinned commits
  radar.yaml      Tools radar entries
snippets/         Small type-checked code examples that don't belong in a lab
e2e/              Playwright and axe tests
scripts/          Lab and link checks
pipeline/         Daily news search: queries.yaml, sources.yaml (blocked domains), search, scoring, and the scripts the news workflow runs
docs/             Design spec, plans and owner setup
```

## Writing content

- **A guide** goes in `src/content/guides/<slug>.mdx`, **a test type** in `src/content/test-types/<slug>.mdx`. The required fields are in [`schemas.ts`](src/content/schemas.ts).
- New pages start as `status: draft`. Drafts are built only for tests, never deployed. To publish one, set `status: published` and a `reviewed:` date.
- Every link between pages, labs and radar entries is checked at build time. A link to a page that doesn't exist, including one that is still a draft, fails the build and names the page.
- **A news item** goes in `src/content/news/<date>-<slug>.md` and always links its original source. Before adding one, open the source and check it says what the summary claims, then run `npm run check:news`. A weekly workflow re-checks every source link. Use reliable sources only: official docs, changelogs, release notes or newsletters, research papers, or established publications; for a release, link the official release page, not an aggregator.

### Showing lab code

```mdx
<LabSnippet lab="quality-golden-path" path="src/transfer-limit.ts" lines="61-65" mark="3" />
```

The build fetches the file at the commit pinned in `data/labs.yaml` and caches it in `.cache/labs`. If GitHub is unreachable, the build uses the cache. With no cache, the build fails and names the lab, the file and the commit. It never ships an empty code block.

**Bumping a lab:**
1. Run `npm run check:lab-drift` (set `GITHUB_TOKEN` to avoid GitHub's rate limit, for example `GITHUB_TOKEN=$(gh auth token)`). It prints the new commit and, for each excerpt whose file changed, one of:
   - **moved**: same code, new `lines=`: copy the new range;
   - **changed**: the quoted code itself changed: reread the snippet and the text around it;
   - **deleted** or **renamed**: point the snippet at the new file or remove it.
2. Set the new `commit` in `data/labs.yaml` and apply the fixes.
3. Reread text on those pages that describes the changed files, and anything marked "planned" that may now be built.
4. Run `npm run check`. A range past the end of a file fails the build; a range that only moved does not, which is why step 1 matters.

## How changes ship

```text
pull request ──▶ ci (lint · typecheck · tests · builds · e2e + axe) ──▶ owner review ──▶ merge to main
                                                                                          │
                                                       ci passes on main ──▶ deploy to Cloudflare Pages
```

Deploy and news secrets live only in GitHub Secrets. The news workflow has no Anthropic key at all: it signs in to Claude through workload identity federation, with a token that lasts minutes. One-time setup: [docs/OWNER-SETUP.md](docs/OWNER-SETUP.md).

## Contributing

Corrections and suggestions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

- Code: [MIT](LICENSE).
- Written content (`src/content/**`, `ROADMAP.md`): [CC BY 4.0](LICENSE-CONTENT). You may reuse it with credit.
- Code shown from the lab repositories is under those repositories' own licenses.

---

<div align="center"><sub>By Katarzyna Vaňous · AI-assisted, human-reviewed</sub></div>
