# QA in the AI Era

A practical site for QA engineers and QA leads working alongside AI coding agents: metrics, quality gates, test types and agentic testing. Every guide ties back to running code in a public lab repository.

**Site:** https://qa-in-the-ai-era.pages.dev · **Roadmap:** [ROADMAP.md](ROADMAP.md)

## Run it

Node 22 (see `.nvmrc`).

```bash
npm ci
npm run dev          # http://localhost:4321 (search works only on a build)
npm run check        # lint, typecheck, unit tests, both builds, end-to-end tests
```

| Script | What it does |
|---|---|
| `npm run build` | Production build plus the Pagefind search index. No drafts, no fixtures. |
| `npm run build:e2e` | Build with test fixtures and draft pages, used by the end-to-end tests. |
| `npm run e2e` | Playwright tests, including axe accessibility checks, against the last build. |
| `npm run check:labs` | Reports how far each pinned lab commit is behind its repository. |

## How content works

- **Guides** live in `src/content/guides/*.mdx`, **test types** in `src/content/test-types/*.mdx`. The schemas in `src/content/schemas.ts` say which fields are required.
- A page with `status: draft` is built only by `build:e2e`. Set `status: published` and a `reviewed:` date once you have read and checked it.
- **Radar** entries are in `data/radar.yaml`. Every link between pages, labs and radar entries is checked at build time; a broken one fails the build.
- **News** items land in `src/content/news/` through a pull request that the owner reviews. Nothing is published without that review.

## How labs work

Code examples come from the lab repositories, pinned to an exact commit in `data/labs.yaml`:

```mdx
<LabSnippet lab="quality-golden-path" path="src/transfer-limit.ts" lines="61-65" />
```

The build fetches the file at that commit and caches it in `.cache/labs`, so a page always shows code that ran. Short examples that don't belong in a lab live in `snippets/` and are type-checked by `npm run typecheck`.

**Bumping a lab:** run `npm run check:labs`, read what changed in the lab, set the new `commit` in `data/labs.yaml`, then `npm run check`. If a line range moved, the build tells you which snippet to fix.

## Owner review flow

1. Content and news arrive as pull requests.
2. CI runs `lint`, `typecheck`, unit tests, both builds and the end-to-end tests.
3. The owner reads the change, edits if needed, sets `reviewed:` and merges.
4. A merge to `main` deploys to Cloudflare Pages (`.github/workflows/deploy.yml`).

One-time setup for the owner: [docs/OWNER-SETUP.md](docs/OWNER-SETUP.md).

## License

Code: [MIT](LICENSE). Written content (`src/content/**`, `ROADMAP.md`): [CC BY 4.0](LICENSE-CONTENT).
