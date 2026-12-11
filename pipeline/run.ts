import type { NewsSourceCheck } from '../scripts/check-news-lib.ts';
import type { NewsCategory, NewsItem, Seen } from './lib.ts';
import { normalizeUrl, similarTitles, sourceLabel } from './lib.ts';

/** A search hit. `text` is the page text the summary must come from. */
export type Candidate = { title: string; url: string; publishedDate?: string; text: string };

/** What the model says about one candidate. */
export type Assessment = { relevance: number; category: NewsCategory; title: string; summary: string; reason: string };

export type PipelineDeps = {
  queries: string[];
  seen: Seen;
  /** Source URLs of news already on main or in the open news PR. */
  existingUrls: string[];
  now: Date;
  search: (query: string, since: Date) => Promise<Candidate[]>;
  /** null = the model declined or gave no usable answer. */
  assess: (candidate: Candidate) => Promise<Assessment | null>;
  checkSource: (url: string) => Promise<NewsSourceCheck>;
};

/** failedSearches: queries whose search threw (all of them failing usually means a bad key). */
export type PipelineResult = { items: NewsItem[]; seen: Seen; report: string; failedSearches: number };

export const MIN_RELEVANCE = 4;
export const MAX_ITEMS = 10;
const WINDOW_DAYS = 7;
const PARALLEL = 4;

type Accepted = { item: NewsItem; key: string; reason: string };

export async function runPipeline(deps: PipelineDeps): Promise<PipelineResult> {
  const day = deps.now.toISOString().slice(0, 10);
  const since = new Date(deps.now.getTime() - WINDOW_DAYS * 86_400_000);
  const seen: Seen = { ...deps.seen };
  const known = new Set([...Object.keys(seen), ...deps.existingUrls.map(normalizeUrl)]);
  const notes: string[] = [];
  const remember = (key: string) => (seen[key] ??= day);

  // 1. Search, then drop what we've seen and duplicates within this run.
  const fresh: { c: Candidate; key: string }[] = [];
  let found = 0;
  let failedSearches = 0;
  for (const q of deps.queries) {
    let hits: Candidate[];
    try {
      hits = await deps.search(q, since);
    } catch (e) {
      failedSearches++;
      notes.push(`- Search failed for "${q}": ${(e as Error).message}`);
      continue;
    }
    for (const c of hits) {
      found++;
      let key: string;
      try {
        key = normalizeUrl(c.url);
      } catch {
        continue;
      }
      if (known.has(key) || fresh.some((f) => similarTitles(f.c.title, c.title))) continue;
      known.add(key);
      fresh.push({ c, key });
    }
  }

  // 2. Check each candidate: date, source, then the model.
  const accepted: Accepted[] = [];
  const counts = { noDate: 0, sourceDown: 0, lowScore: 0, failed: 0 };
  const check = async ({ c, key }: { c: Candidate; key: string }) => {
    const date = c.publishedDate?.slice(0, 10);
    const t = date ? Date.parse(date) : NaN;
    if (!date || Number.isNaN(t) || t > deps.now.getTime() || t < since.getTime() - 86_400_000) {
      counts.noDate++;
      remember(key);
      return;
    }
    const src = await deps.checkSource(c.url);
    if (!src.ok) {
      counts.sourceDown++;
      notes.push(`- Source didn't open, will retry: ${c.url} (${src.reason})`);
      return;
    }
    let a: Assessment | null;
    try {
      a = await deps.assess(c);
    } catch (e) {
      counts.failed++;
      notes.push(`- Model error, will retry: ${c.url} (${(e as Error).message})`);
      return;
    }
    if (!a) {
      counts.failed++;
      return;
    }
    if (a.relevance < MIN_RELEVANCE) {
      counts.lowScore++;
      remember(key);
      return;
    }
    accepted.push({
      key,
      reason: a.reason,
      item: { title: a.title, url: c.url, source: sourceLabel(c.url), date, category: a.category, score: a.relevance, summary: a.summary },
    });
  };
  const queue = [...fresh];
  await Promise.all(Array.from({ length: PARALLEL }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) await check(next);
  }));

  // 3. Keep the best; the rest stay unseen so a later run can still pick them.
  const order = new Map(fresh.map((f, i) => [f.key, i]));
  accepted.sort((a, b) => b.item.score - a.item.score || order.get(a.key)! - order.get(b.key)!);
  const kept = accepted.slice(0, MAX_ITEMS);
  for (const k of kept) remember(k.key);

  const report = [
    kept.length ? `### ${kept.length} new item${kept.length === 1 ? '' : 's'}` : '### No new items',
    ...kept.map((k) => `- **${k.item.title}** (${k.item.category}, ${k.item.score}/5): ${k.reason}\n  ${k.item.url}`),
    '',
    `Searched ${deps.queries.length} queries, ${found} results, ${fresh.length} new. ` +
      `No usable date: ${counts.noDate}. Source down: ${counts.sourceDown}. Below ${MIN_RELEVANCE}: ${counts.lowScore}. ` +
      `Model gave no answer: ${counts.failed}. Over the limit of ${MAX_ITEMS}: ${accepted.length - kept.length}.`,
    ...(notes.length ? ['', ...notes] : []),
  ].join('\n');

  return { items: kept.map((k) => k.item), seen, report, failedSearches };
}
