# Snippets

Short code examples written only for the website, for test types that have no lab repo yet.
Each file is shown on a page with `<LocalSnippet path="…" lines="…" />`.

Rules:
- TypeScript first (Playwright, Vitest). Another language only where TS has no reasonable tool, with a note why.
- Every file must typecheck: `npm run typecheck` runs `tsc -p snippets`.
- Libraries the snippets import are devDependencies of the root `package.json`. Add one only when a snippet needs it.
