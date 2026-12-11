# News Pipeline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** A daily GitHub Action finds candidate news with Exa, checks each source opens, has Claude score and summarise it from the page text, and adds the good ones to one rolling "News" PR for the owner to curate.

**Architecture:** Pure, tested TypeScript in `pipeline/` (dedupe, slug, front matter, orchestration with injected search / assess / source-check), thin adapters for Exa (fetch) and Claude (`@anthropic-ai/sdk`), a thin CLI, and a workflow that does the git and `gh` work. "Already seen" state lives in `seen.json` on the `news-state` branch, outside the PR.

**Tech Stack:** Node 22 (runs `.ts` directly), Vitest, `@anthropic-ai/sdk` 1.20, Exa `POST https://api.exa.ai/search`, `yaml`, GitHub Actions + `gh`.

**Spec:** `docs/specs/2026-12-11-qa-ai-hub-design.md` §5.4 (plus §4 secrets rule).

**Base:** stacked on `content/first-news` (PR #3) for `checkNewsSource` and the fixture-only news loader. PR #3 merges first.

## Global Constraints

- Runs daily at 6:00 UTC and by hand (`workflow_dispatch`).
- Search window: the last 7 days. Max 10 items per run; only relevance ≥ 4.
- Model: `claude-sonnet-5-5` by default, overridable by the `NEWS_MODEL` variable.
- Categories: `tools`, `agents`, `research`, `practices`, `testing-ai` (the existing `NEWS_CATEGORIES`).
- Owner rule: every item links its source, and the source is checked to open (`checkNewsSource`) before the item is written. The summary is written only from the fetched page text.
- `url`, `source` and `date` come from the search result, never from the model. No `publishedDate` means the item is dropped; a date is never invented.
- Keys (`EXA_API_KEY`, `ANTHROPIC_API_KEY`, `NEWS_PAT`) live only in GitHub Secrets, only on the steps that need them. Without them the workflow exits green with a notice.
- Web text is untrusted: front matter is written with `yaml`, every item is validated with `newsSchema`, the model gets no tools, and no titles are interpolated into shell lines.

## Review Focus

1. A page whose text tells the model to do something else: the output stays a schema-valid assessment, or the item is dropped.
2. A title with quotes, colons, newlines or `---`: front matter still parses and matches `newsSchema`.
3. The same story under two URLs (tracking params, `www.`, trailing slash) or with near-identical titles in one run: one item.
4. A source that is down today: not marked seen, so tomorrow can retry it.
5. The owner deleted items from the open PR: they are in `seen.json` and never come back.

## Tasks

### Task 1: Pure helpers (`pipeline/lib.ts`)
`normalizeUrl`, `sourceLabel`, `slugify`, `similarTitles`, `toNewsMarkdown(item)` (validated with `newsSchema`), `pruneSeen`. Vitest picks up `pipeline/**/*.test.ts`.

### Task 2: Orchestrator (`pipeline/run.ts`)
`runPipeline({ queries, seen, existingUrls, search, assess, checkSource, now })` → `{ items, seen, report }`. Order per candidate: skip seen/existing/duplicate → drop without date (seen) → source check (fail: not seen) → assess (error/refusal: not seen; relevance < 4: seen) → top 10 by score (the rest stay unseen for tomorrow).

### Task 3: Exa adapter (`pipeline/exa.ts`)
`searchExa(query, since, apiKey, fetchImpl)` → candidates with `title, url, publishedDate?, text` (text capped). No `category` filter, so releases, repos and papers stay in.

### Task 4: Claude adapter (`pipeline/assess.ts`)
`assessWithClaude(candidate, client, model)` via `client.beta.messages.parse` + `betaZodOutputFormat`, effort `medium`, `fallbacks: "default"`; refusal or unparsable output → `null`. Prompt treats the page as data.

### Task 5: CLI + queries (`pipeline/main.ts`, `pipeline/queries.yaml`)
Reads queries, `seen.json`, existing news dirs; writes item files, the new `seen.json` and a Markdown report. `--dry-run` writes nothing.

### Task 6: Workflow + docs (`.github/workflows/news.yml`, OWNER-SETUP §4, README)
Gate on secrets → pick branch (open PR: append; none: reset `news/pending` to `main`) → run → push `news/pending` → open PR or comment with the report → push `news-state`.
