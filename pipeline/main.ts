// Usage: node pipeline/main.ts --seen <seen.json> [--out src/content/news] [--existing <dir>]... [--report <file>] [--dry-run]
// Needs EXA_API_KEY, and for Claude either the federation settings in GitHub Actions or ANTHROPIC_API_KEY
// locally (see claude-client.ts). NEWS_MODEL overrides the model.
// Writes new item files into --out and the updated seen list into --seen; --dry-run writes nothing.
// If some API calls failed, the run still writes what it found and lists the errors in --errors-file,
// so the workflow can publish first and then fail.
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { parse } from 'yaml';
import { checkNewsSource } from '../scripts/check-news-lib.ts';
import { assessWithClaude, DEFAULT_MODEL } from './assess.ts';
import { createClaudeClient } from './claude-client.ts';
import { searchExa } from './exa.ts';
import { readExistingUrls, readSeen, writeItems } from './files.ts';
import { pruneSeen } from './lib.ts';
import { runPipeline } from './run.ts';

const { values: args } = parseArgs({
  options: {
    seen: { type: 'string' },
    out: { type: 'string', default: 'src/content/news' },
    existing: { type: 'string', multiple: true, default: [] },
    report: { type: 'string' },
    'errors-file': { type: 'string' },
    'dry-run': { type: 'boolean', default: false },
  },
});

const exaKey = process.env.EXA_API_KEY;
const client = createClaudeClient(process.env);
if (!exaKey || !client || !args.seen) {
  console.error('news: needs --seen <file>, EXA_API_KEY, and the Anthropic federation settings (GitHub Actions) or ANTHROPIC_API_KEY (local)');
  process.exit(1);
}

const config = parse(await readFile(new URL('queries.yaml', import.meta.url), 'utf8')) as { queries?: unknown };
const queries = Array.isArray(config.queries) ? config.queries.filter((q): q is string => typeof q === 'string' && q.trim() !== '') : [];
if (!queries.length) {
  console.error('news: pipeline/queries.yaml has no queries');
  process.exit(1);
}

const sources = parse(await readFile(new URL('sources.yaml', import.meta.url), 'utf8')) as { blocked?: unknown };
const blocked = Array.isArray(sources?.blocked) ? sources.blocked.filter((d): d is string => typeof d === 'string' && d.trim() !== '') : [];

const model = process.env.NEWS_MODEL || DEFAULT_MODEL;
const now = new Date();
const result = await runPipeline({
  queries,
  seen: await readSeen(args.seen),
  existingUrls: await readExistingUrls([args.out, ...args.existing]),
  now,
  search: (q, since) => searchExa(q, since, exaKey, fetch, blocked),
  blocked,
  assess: (c) => assessWithClaude(c, client, model),
  checkSource: (url) => checkNewsSource(url),
});

if (args['dry-run']) {
  for (const item of result.items) console.log(JSON.stringify(item, null, 2));
} else {
  const files = await writeItems(args.out, result.items);
  for (const f of files) console.log(`news: wrote ${args.out}/${f}`);
  const seen = pruneSeen(result.seen, now);
  const sorted = Object.fromEntries(Object.entries(seen).sort(([a], [b]) => a.localeCompare(b)));
  await writeFile(args.seen, `${JSON.stringify(sorted, null, 2)}\n`);
}
if (args.report) await writeFile(args.report, `${result.report}\n`);
if (args['errors-file'] && result.apiErrors > 0) {
  await writeFile(args['errors-file'], `${result.apiErrors} API call(s) failed; see the run summary.\n`);
}
console.log(result.report);
if (result.failedSearches === queries.length) {
  console.error('news: every search failed; check EXA_API_KEY');
  process.exit(1);
}
if (result.assessed > 0 && result.failedAssessments === result.assessed) {
  console.error(`news: the model gave no answer for any of ${result.assessed} candidates; check the Anthropic federation settings (or ANTHROPIC_API_KEY locally) and NEWS_MODEL`);
  process.exit(1);
}
