import { stringify } from 'yaml';
import { NEWS_CATEGORIES, newsSchema } from '../src/content/schemas.ts';

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

/** One approved news item, ready to be written as src/content/news/<date>-<slug>.md. */
export type NewsItem = {
  title: string;
  url: string;
  source: string;
  date: string; // YYYY-MM-DD
  category: NewsCategory;
  score: number;
  summary: string;
};

/**
 * URL -> the day it was first seen (YYYY-MM-DD). A paper that was kept or scored low also has an `arxiv:<id>` key,
 * and a release a `release:<tool>@<version>` key.
 */
export type Seen = Record<string, string>;

const TRACKING = /^(utm_|ref$|ref_src$|fbclid$|gclid$|mc_[a-z]+$)/;

/** The same page under small URL differences (www, tracking params, fragment, trailing slash) gets one key. */
export function normalizeUrl(raw: string): string {
  const u = new URL(raw);
  u.hostname = u.hostname.toLowerCase().replace(/^www\./, '');
  u.hash = '';
  for (const key of [...u.searchParams.keys()]) if (TRACKING.test(key)) u.searchParams.delete(key);
  if (u.pathname.length > 1) u.pathname = u.pathname.replace(/\/+$/, '');
  return u.toString();
}

/** A paper identity, not a replacement for the source URL or for checking that it opens. */
export function arxivPaperId(raw: string): string | undefined {
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return undefined;
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return undefined;
  const host = u.hostname.replace(/^www\./, '');
  const path = u.pathname.replace(/\/+$/, '');
  let id: string | undefined;
  if (host === 'arxiv.org' || host === 'export.arxiv.org') id = /^\/(?:abs|html|pdf)\/(.+)$/.exec(path)?.[1];
  if (host === 'alphaxiv.org') id = /^\/(?:abs|overview|pdf)\/(.+)$/.exec(path)?.[1];
  if (host === 'doi.org' || host === 'dx.doi.org') id = /^\/10\.48550\/arxiv\.(.+)$/i.exec(path)?.[1];
  if (host === 'huggingface.co') id = /^\/papers\/(.+)$/.exec(path)?.[1];
  // arXiv has both modern numeric identifiers and pre-2007 archive/number identifiers.
  return /^(\d{4}\.\d{4,5}|[a-z-]+(?:\.[a-z]{2})?\/\d{7})(?:v[1-9]\d*)?(?:\.pdf)?$/i.exec(id ?? '')?.[1].toLowerCase();
}

/** The key under which the seen list remembers a paper that was kept or scored low, whichever copy was read. */
export const paperKey = (paperId: string) => `arxiv:${paperId}`;

/** arXiv's own abstract page: the copy a reader should land on when it opens. */
export function isArxivAbstract(raw: string): boolean {
  const u = new URL(raw);
  return u.hostname.replace(/^www\./, '') === 'arxiv.org' && u.pathname.startsWith('/abs/');
}

const VERSION = String.raw`v?(\d+(?:\.\d+){1,3})(?:[-.]?(alpha|beta|rc|canary|preview|next|dev)[-.]?(\d+)?)?`;
const VERSION_WORD = new RegExp(`^${VERSION}$`, 'i');
const VERSION_IN_TAG = new RegExp(`(?<![\\d.])${VERSION}(?![\\d.])`, 'i');
/** Words that end a tool's name when reading a headline backwards from the version. */
const NOT_A_NAME = new Set(
  ('a an the in to of for with on from and or at by is as new now about into using use vs version v whats ' +
    'release releases released releasing announcing announces announced introducing introduces ships shipped ' +
    'launches launched upgrading upgrade updating update updated meet').split(' '),
);
/** A two-part version alone ("GPT 5.2") may be a product name: the headline or the URL must also talk about a release. */
const RELEASE_WORDS = /\b(releas\w*|ship\w*|adds?|added|launch\w*|announc\w*|introduc\w*|changelog|what'?s new|breaking|upgrad\w*|is out|available|lands?)\b/i;

/** 1.66.0 and v1.66 are one version; 5.2.0-beta.2 is not 5.2.0. */
function versionId(core: string, pre?: string, n?: string): string {
  const parts = core.split('.').map(Number);
  while (parts.length > 1 && parts.at(-1) === 0) parts.pop();
  return parts.join('.') + (pre ? `-${pre.toLowerCase()}${n ?? ''}` : '');
}

/**
 * The release a page reports, as `release:<tool>@<version>`: read from a GitHub release URL, otherwise from a headline
 * that names a tool right before a version ("Playwright MCP 0.0.87: ..."). Undefined when the page isn't clearly a
 * release report, so two pages are only ever folded into one story on the same tool name and the same version.
 */
export function releaseKey(raw: string, title = ''): string | undefined {
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return undefined;
  }
  const key = (name: string, v: RegExpExecArray) => {
    const tool = name.toLowerCase().replace(/[^a-z0-9]/g, '');
    return /[a-z]/.test(tool) ? `release:${tool}@${versionId(v[1], v[2], v[3])}` : undefined;
  };
  if (u.hostname.replace(/^www\./, '') === 'github.com') {
    const m = /^\/[^/]+\/([^/]+)\/releases\/tag\/([^/]+)\/?$/.exec(u.pathname);
    let tag = m?.[2] ?? '';
    try {
      tag = decodeURIComponent(tag);
    } catch {
      // keep the raw tag
    }
    const v = VERSION_IN_TAG.exec(tag);
    if (m && v) return key(m[1], v);
  }
  const tokens = title.trim().split(/\s+/);
  for (let i = 1; i < tokens.length; i++) {
    const v = VERSION_WORD.exec(tokens[i].replace(/^\(/, '').replace(/[),:;!?.]+$/, ''));
    if (!v) continue;
    const name: string[] = [];
    let j = i - 1;
    if (/^(v|version)$/i.test(tokens[j])) j--;
    for (; j >= 0 && name.length < 3; j--) {
      const word = tokens[j];
      if (!/^@?[a-z0-9][a-z0-9.+#/_-]*$/i.test(word) || NOT_A_NAME.has(word.toLowerCase())) break;
      name.unshift(word);
    }
    const firm = v[1].split('.').length >= 3 || v[2] !== undefined;
    if (!name.length || !(firm || RELEASE_WORDS.test(`${title} ${u.pathname.replace(/[-_/.]+/g, ' ')}`))) return undefined;
    return key(name.join(''), v);
  }
  return undefined;
}

/** Which report of a release to read first: 0 its GitHub release page, 1 a page on the tool's own site, 2 any other. */
export function releaseSourceRank(raw: string, release: string): 0 | 1 | 2 {
  if (releaseKey(raw) === release) return 0;
  const tool = release.slice('release:'.length).split('@')[0];
  return new URL(raw).hostname.toLowerCase().split('.').includes(tool) ? 1 : 2;
}

/** How the source is named on the site: the repository for GitHub, otherwise the host. */
export function sourceLabel(raw: string): string {
  const u = new URL(raw);
  const host = u.hostname.toLowerCase().replace(/^www\./, '');
  if (host === 'github.com') {
    const [owner, repo] = u.pathname.split('/').filter(Boolean);
    if (owner && repo) return `${host}/${owner}/${repo}`;
  }
  return host;
}

export function slugify(text: string): string {
  const s = text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/, '');
  return s || 'item';
}

const words = (t: string) => new Set(t.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));

const versions = (t: string) =>
  [...t.matchAll(new RegExp(`(?<![\\w.])${VERSION}(?!\\w)`, 'gi'))].map((m) => versionId(m[1], m[2], m[3])).sort().join(' ');

/**
 * Two headlines about the same story: at least 80% of their words are shared. Headlines that name different versions
 * (Playwright 1.65 and 1.66) are different stories whatever else they share.
 */
export function similarTitles(a: string, b: string): boolean {
  const x = words(a);
  const y = words(b);
  if (!x.size || !y.size) return false;
  const [va, vb] = [versions(a), versions(b)];
  if (va && vb && va !== vb) return false;
  const shared = [...x].filter((w) => y.has(w)).length;
  return shared / new Set([...x, ...y]).size >= 0.8;
}

/** The file for one item. Front matter is written by the yaml library and checked against the site's schema. */
export function toNewsMarkdown(item: NewsItem): { path: string; content: string } {
  const data = { ...item, aiSummary: true as const };
  newsSchema.parse(data);
  return {
    path: `${item.date}-${slugify(item.title)}.md`,
    content: `---\n${stringify(data, { lineWidth: 0 })}---\n`,
  };
}

const KEEP_DAYS = 60;

/** The search only looks back 7 days, so URLs older than 60 days can be forgotten. */
export function pruneSeen(seen: Seen, now: Date): Seen {
  const cutoff = new Date(now.getTime() - KEEP_DAYS * 86_400_000).toISOString().slice(0, 10);
  return Object.fromEntries(Object.entries(seen).filter(([, day]) => day >= cutoff));
}

/** True if the URL's host is one of the blocked domains or a subdomain of one. */
export function isBlocked(raw: string, blocked: string[]): boolean {
  let host: string;
  try {
    host = new URL(raw).hostname.toLowerCase();
  } catch {
    return false;
  }
  return blocked.some((d) => {
    const domain = d.trim().toLowerCase();
    return domain !== '' && (host === domain || host.endsWith(`.${domain}`));
  });
}
