import type { NewsSourceCheck } from '../scripts/check-news-lib.ts';
import type { NewsCategory, NewsItem, Seen } from './lib.ts';
import { arxivPaperId, isArxivAbstract, isBlocked, normalizeUrl, paperKey, releaseKey, releaseSourceRank, similarTitles, sourceLabel } from './lib.ts';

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

type Copy = { c: Candidate; key: string };
type StoryKind = 'paper' | 'release';
/**
 * One story. `story` is its `arxiv:<id>` or `release:<tool>@<version>` key, when it has one. `others` are more copies
 * of the same paper or more reports of the same release; `twins` are other pages with a near-identical title.
 */
type Fresh = Copy & { twins: string[]; story: string | undefined; kind: StoryKind | undefined; others: Copy[]; readUrl?: string };

/** What a candidate is one more page of. A published or pending item is known by its URL alone, so the title is optional. */
function storyOf(url: string, title?: string): { story: string; kind: StoryKind } | undefined {
  const paperId = arxivPaperId(url);
  if (paperId) return { story: paperKey(paperId), kind: 'paper' };
  const release = releaseKey(url, title);
  return release ? { story: release, kind: 'release' } : undefined;
}

/** Page-written text in a PR comment must not @mention anyone or embed images. */
const defang = (t: string) => t.replace(/@/g, '@\u200b').replace(/!\[/g, '[');

type Accepted = { item: NewsItem; entry: Fresh; reason: string; sourceType: SourceType };

/** At most this many folded pages are named in the report; the rest are counted. */
const MAX_FOLDED_LISTED = 20;
/** A page's own title, safe on one report line. `defang` runs over the whole report afterwards. */
const oneLine = (t: string) => {
  const flat = t.replace(/\s+/g, ' ').trim().replace(/"/g, "'");
  return flat.length > 140 ? `${flat.slice(0, 139)}…` : flat;
};
const releaseName = (story: string) => story.slice('release:'.length).replace('@', ' ');

/** How many links were folded into another item, or nothing when there were none. */
function foldedLine(label: string, n: { existing: number; decided: number; extra: number }, one: string, many: string): string[] {
  if (!n.existing && !n.decided && !n.extra) return [];
  return [`${label}: ${n.existing} already published or pending, ${n.decided} decided on an earlier run, ${n.extra} extra ${n.extra === 1 ? one : many} in this run.`];
}

export async function runPipeline(deps: PipelineDeps): Promise<PipelineResult> {
  const day = deps.now.toISOString().slice(0, 10);
  const since = new Date(deps.now.getTime() - WINDOW_DAYS * 86_400_000);
  const seen: Seen = { ...deps.seen };
  const known = new Set([...Object.keys(seen), ...deps.existingUrls.map(normalizeUrl)]);
  // A whole paper or release is suppressed when it is published or pending, or when an earlier run kept it or scored
  // it low (its story key in the seen list). A seen URL alone doesn't: it may be an undated or unreliable copy.
  const existingStories = new Set(deps.existingUrls.map((url) => storyOf(url)?.story).filter((s) => s !== undefined));
  const folded = { paper: { existing: 0, decided: 0, extra: 0 }, release: { existing: 0, decided: 0, extra: 0 } };
  /** Release reports skipped because the release is published, pending or decided: named in the report. */
  const foldedEarlier: string[] = [];
  const foldedPage = (c: Candidate, story: string, why: string) => `- ${c.url} "${oneLine(c.title)}" (${releaseName(story)}, ${why})`;
  let twinCount = 0;
  const notes: string[] = [];
  const dropped: string[] = [];
  const blocked = deps.blocked ?? [];
  /** withTwins = false when the reason is this copy's own (no usable date): a dated twin should still get its turn. */
  const remember = (e: Fresh, withTwins = true) => {
    for (const k of withTwins ? [e.key, ...e.others.map((o) => o.key), ...e.twins] : [e.key]) seen[k] ??= day;
    // The decision was about the paper or the release, so no other page of it needs a model call on a later run.
    if (withTwins && e.story) seen[e.story] ??= day;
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
      const { story, kind } = storyOf(c.url, c.title) ?? {};
      if (story && kind && existingStories.has(story)) {
        folded[kind].existing++;
        if (kind === 'release') foldedEarlier.push(foldedPage(c, story, 'already published or pending'));
        continue;
      }
      if (story && kind && seen[story]) {
        folded[kind].decided++;
        if (kind === 'release') foldedEarlier.push(foldedPage(c, story, 'decided on an earlier run'));
        continue;
      }
      if (isBlocked(c.url, blocked)) {
        seen[key] ??= day;
        dropped.push(`- ${c.url} (blocked domain)`);
        continue;
      }
      // Copies of one paper, or reports of one release, are one story: one model call and one review slot, whatever
      // their titles.
      const sameStory = story ? fresh.find((f) => f.story === story) : undefined;
      if (sameStory && kind) {
        sameStory.others.push({ c, key });
        folded[kind].extra++;
        continue;
      }
      // Two different papers or releases are never the same story, however alike their titles.
      const twin = fresh.find((f) => !(f.story && story) && similarTitles(f.c.title, c.title));
      if (twin) {
        twin.twins.push(key); // same story elsewhere: remembered together with it
        twinCount++;
      } else fresh.push({ c, key, twins: [], story, kind, others: [] });
    }
  }

  // 2. Check each candidate: date, source, then the model.
  const accepted: Accepted[] = [];
  const counts = { noDate: 0, sourceDown: 0, lowScore: 0, failed: 0, overCap: 0 };
  let assessed = 0;
  let modelErrors = 0;
  const usableDate = (c: Candidate) => {
    const date = /^\d{4}-\d{2}-\d{2}/.exec(c.publishedDate ?? '')?.[0];
    const t = date ? Date.parse(date) : NaN;
    return !date || Number.isNaN(t) || t > deps.now.getTime() || t < since.getTime() - 86_400_000 ? undefined : date;
  };
  const check = async (e: Fresh) => {
    // Of a story's pages, read the first that has a date and opens: arXiv's abstract page before a paper's other
    // copies; a release's GitHub release page, then the tool's own site, before other reports of it.
    const rank = (url: string) => (e.kind === 'release' && e.story ? releaseSourceRank(url, e.story) : isArxivAbstract(url) ? 0 : 1);
    const preferred: Copy[] = [e, ...e.others].sort((a, b) => rank(a.c.url) - rank(b.c.url));
    e.readUrl = preferred[0].c.url;
    let read: { c: Candidate; key: string; date: string } | undefined;
    let down = false;
    for (const copy of preferred) {
      const copyDate = usableDate(copy.c);
      if (!copyDate) {
        seen[copy.key] ??= day; // this copy's own fault: another copy, or a dated twin, still gets its turn
        continue;
      }
      const src = await deps.checkSource(copy.c.url);
      if (!src.ok) {
        down = true;
        notes.push(`- Source didn't open, will retry: ${copy.c.url} (${src.reason})`);
        continue;
      }
      read = { ...copy, date: copyDate };
      break;
    }
    if (!read) {
      if (down) counts.sourceDown++;
      else counts.noDate++;
      return;
    }
    const { c, date } = read;
    e.readUrl = c.url;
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
      // A weak report of a release scoring low says little about the release: only that page is remembered, so the
      // release page or another report gets its turn on a later run. A low score on the release page settles it.
      if (e.kind === 'release' && e.story && releaseSourceRank(c.url, e.story) !== 0) seen[read.key] ??= day;
      else remember(e);
      return;
    }
    if (a.sourceType === 'other') {
      seen[read.key] ??= day; // a twin or another copy may be the official page: it gets its turn on a later run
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
  const kept = accepted.slice(0, MAX_ITEMS);
  for (const k of kept) remember(k.entry);

  // Every page folded into a release is named, so a different story merged by mistake can be seen in review.
  const foldedPages = [
    ...foldedEarlier,
    ...fresh.flatMap((f) => {
      const { story, readUrl } = f;
      if (f.kind !== 'release' || !story || !readUrl) return [];
      return [f, ...f.others].filter((o) => o.c.url !== readUrl).map((o) => foldedPage(o.c, story, `same release as ${readUrl}`));
    }),
  ];
  const report = [
    kept.length ? `### ${kept.length} new item${kept.length === 1 ? '' : 's'}` : '### No new items',
    ...kept.map((k) => `- **${k.item.title}** (${k.item.category}, ${k.item.score}/5, ${k.sourceType} source): ${k.reason}\n  ${k.item.url}`),
    '',
    `Searched ${deps.queries.length} queries, ${found} results, ${fresh.length} new. ` +
      `No usable date: ${counts.noDate}. Source down: ${counts.sourceDown}. Below ${MIN_RELEVANCE}: ${counts.lowScore}. ` +
      `Model gave no answer: ${counts.failed}. Left for the next run (over ${MAX_ASSESS} model calls): ${counts.overCap}. Over the limit of ${MAX_ITEMS}: ${accepted.length - kept.length}.`,
    ...foldedLine('Copies of arXiv papers skipped', folded.paper, 'copy', 'copies'),
    ...foldedLine('Other reports of a release skipped', folded.release, 'report', 'reports'),
    ...(foldedPages.length
      ? ['', `Pages folded into a release and not read (${foldedPages.length}):`, ...foldedPages.slice(0, MAX_FOLDED_LISTED),
          ...(foldedPages.length > MAX_FOLDED_LISTED ? [`- and ${foldedPages.length - MAX_FOLDED_LISTED} more`] : [])]
      : []),
    ...(twinCount ? [`Pages with a near-identical title to another result, skipped: ${twinCount}.`] : []),
    ...(dropped.length ? ['', `Dropped ${dropped.length} result${dropped.length === 1 ? '' : 's'} from unreliable sources:`, ...dropped] : []),
    ...(notes.length ? ['', ...notes] : []),
  ].join('\n');
  const safeReport = defang(report);

  return { items: kept.map((k) => k.item), seen, report: safeReport, failedSearches, assessed, failedAssessments: counts.failed, apiErrors: failedSearches + modelErrors };
}
