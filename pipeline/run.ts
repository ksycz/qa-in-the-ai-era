import type { NewsSourceCheck } from '../scripts/check-news-lib.ts';
import type { NewsCategory, NewsItem, Seen } from './lib.ts';
import { arxivPaperId, isBlocked, normalizeUrl, similarTitles, sourceLabel } from './lib.ts';

/** A search hit. `text` is the page text the summary must come from. */
export type Candidate = { title: string; url: string; publishedDate?: string; text: string };

/** Who published the page. Only `other` is rejected: see the prompt in assess.ts. */
export const SOURCE_TYPES = ['official', 'research', 'publication', 'other'] as const;
export type SourceType = (typeof SOURCE_TYPES)[number];

/** What the model says about one candidate. */
export type Assessment = {
  relevance: number;
  category: NewsCategory;
  title: string;
  summary: string;
  reason: string;
  sourceType: SourceType;
};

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
  /** Domains from pipeline/sources.yaml: their results (and subdomains') are dropped before the model sees them. */
  blocked?: string[];
};

/**
 * failedSearches: queries whose search threw. assessed / failedAssessments: candidates sent to the model, and how many
 * of those got no usable answer. All of either failing usually means a bad key or model name.
 */
export type PipelineResult = {
  items: NewsItem[];
  seen: Seen;
  report: string;
  failedSearches: number;
  assessed: number;
  failedAssessments: number;
  /** Searches that failed plus model calls that threw: the run is reported as failed after publishing. */
  apiErrors: number;
};

export const MIN_RELEVANCE = 4;
export const MAX_ITEMS = 10;
const WINDOW_DAYS = 7;
const PARALLEL = 4;
/** Spending cap: at most this many model calls per run. The rest wait for the next run. */
export const MAX_ASSESS = 25;

type Fresh = { c: Candidate; key: string; twins: string[]; paperId: string | undefined };

/** Page-written text in a PR comment must not @mention anyone or embed images. */
const defang = (t: string) => t.replace(/@/g, '@\u200b').replace(/!\[/g, '[');

type Accepted = { item: NewsItem; entry: Fresh; reason: string; sourceType: SourceType };

export async function runPipeline(deps: PipelineDeps): Promise<PipelineResult> {
  const day = deps.now.toISOString().slice(0, 10);
  const since = new Date(deps.now.getTime() - WINDOW_DAYS * 86_400_000);
  const seen: Seen = { ...deps.seen };
  const known = new Set([...Object.keys(seen), ...deps.existingUrls.map(normalizeUrl)]);
  // Only published or pending items can suppress a whole paper. Seen URLs may be rejected or broken copies.
  const existingPapers = new Set(deps.existingUrls.map(arxivPaperId).filter((id) => id !== undefined));
  let existingPaperDuplicates = 0;
  const notes: string[] = [];
  const dropped: string[] = [];
  const blocked = deps.blocked ?? [];
  /** withTwins = false when the reason is this copy's own (no usable date): a dated twin should still get its turn. */
  const remember = (e: Fresh, withTwins = true) => {
    for (const k of withTwins ? [e.key, ...e.twins] : [e.key]) seen[k] ??= day;
  };

  // 1. Search, then drop what we've seen and duplicates within this run.
  const fresh: Fresh[] = [];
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
      if (known.has(key)) continue;
      known.add(key);
      const paperId = arxivPaperId(c.url);
      if (paperId && existingPapers.has(paperId)) {
        existingPaperDuplicates++;
        continue;
      }
      if (isBlocked(c.url, blocked)) {
        seen[key] ??= day;
        dropped.push(`- ${c.url} (blocked domain)`);
        continue;
      }
      // Check recognized aliases independently: the first link may be broken, even with an identical title.
      // Distinct recognized paper IDs also take precedence over title similarity.
      const twin = fresh.find((f) => !(f.paperId && paperId) && similarTitles(f.c.title, c.title));
      if (twin) twin.twins.push(key); // same story elsewhere: remembered together with it
      else fresh.push({ c, key, twins: [], paperId });
    }
  }

  // 2. Check each candidate: date, source, then the model.
  const accepted: Accepted[] = [];
  const counts = { noDate: 0, sourceDown: 0, lowScore: 0, failed: 0, overCap: 0 };
  let assessed = 0;
  let modelErrors = 0;
  const check = async (e: Fresh) => {
    const { c } = e;
    const date = /^\d{4}-\d{2}-\d{2}/.exec(c.publishedDate ?? '')?.[0];
    const t = date ? Date.parse(date) : NaN;
    if (!date || Number.isNaN(t) || t > deps.now.getTime() || t < since.getTime() - 86_400_000) {
      counts.noDate++;
      remember(e, false);
      return;
    }
    const src = await deps.checkSource(c.url);
    if (!src.ok) {
      counts.sourceDown++;
      notes.push(`- Source didn't open, will retry: ${c.url} (${src.reason})`);
      return;
    }
    if (assessed >= MAX_ASSESS) {
      counts.overCap++;
      return;
    }
    assessed++;
    let a: Assessment | null;
    try {
      a = await deps.assess(c);
    } catch (err) {
      counts.failed++;
      modelErrors++;
      notes.push(`- Model error, will retry: ${c.url} (${(err as Error).message})`);
      return;
    }
    if (!a) {
      counts.failed++;
      return;
    }
    if (a.relevance < MIN_RELEVANCE) {
      counts.lowScore++;
      remember(e);
      return;
    }
    if (a.sourceType === 'other') {
      remember(e, false); // a twin may be the official page: it gets its turn on a later run
      dropped.push(`- ${c.url} (unreliable source)`);
      return;
    }
    accepted.push({
      entry: e,
      reason: a.reason,
      sourceType: a.sourceType,
      item: { title: a.title, url: c.url, source: sourceLabel(c.url), date, category: a.category, score: a.relevance, summary: a.summary },
    });
  };
  const queue = [...fresh];
  await Promise.all(Array.from({ length: PARALLEL }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) await check(next);
  }));

  // 3. Keep the best; the rest stay unseen so a later run can still pick them.
  const order = new Map(fresh.map((f, i) => [f.key, i]));
  accepted.sort((a, b) => b.item.score - a.item.score || order.get(a.entry.key)! - order.get(b.entry.key)!);
  // Rank first, then collapse successful copies so they do not consume separate review slots.
  const rankedPapers = new Set<string>();
  const unique = accepted.filter(({ entry: { paperId } }) => {
    if (!paperId) return true;
    if (rankedPapers.has(paperId)) return false;
    rankedPapers.add(paperId);
    return true;
  });
  const kept = unique.slice(0, MAX_ITEMS);
  for (const k of kept) remember(k.entry);

  const report = [
    kept.length ? `### ${kept.length} new item${kept.length === 1 ? '' : 's'}` : '### No new items',
    ...kept.map((k) => `- **${k.item.title}** (${k.item.category}, ${k.item.score}/5, ${k.sourceType} source): ${k.reason}\n  ${k.item.url}`),
    '',
    `Searched ${deps.queries.length} queries, ${found} results, ${fresh.length} new. ` +
      `No usable date: ${counts.noDate}. Source down: ${counts.sourceDown}. Below ${MIN_RELEVANCE}: ${counts.lowScore}. ` +
      `Model gave no answer: ${counts.failed}. Left for the next run (over ${MAX_ASSESS} model calls): ${counts.overCap}. Over the limit of ${MAX_ITEMS}: ${unique.length - kept.length}.`,
    ...(existingPaperDuplicates || accepted.length !== unique.length
      ? [`arXiv duplicates: ${existingPaperDuplicates} already published or pending, ${accepted.length - unique.length} redundant accepted links.`]
      : []),
    ...(dropped.length ? ['', `Dropped ${dropped.length} result${dropped.length === 1 ? '' : 's'} from unreliable sources:`, ...dropped] : []),
    ...(notes.length ? ['', ...notes] : []),
  ].join('\n');
  const safeReport = defang(report);

  return { items: kept.map((k) => k.item), seen, report: safeReport, failedSearches, assessed, failedAssessments: counts.failed, apiErrors: failedSearches + modelErrors };
}
