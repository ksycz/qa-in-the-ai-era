import { describe, expect, test } from 'vitest';
import { parse } from 'yaml';
import { newsSchema } from '../src/content/schemas.ts';
import { arxivPaperId, isBlocked, normalizeUrl, pruneSeen, releaseKey, releaseSourceRank, similarTitles, slugify, sourceLabel, toNewsMarkdown } from './lib.ts';

describe('normalizeUrl', () => {
  test('treats www, tracking params, fragments and trailing slashes as the same page', () => {
    const a = normalizeUrl('https://www.Example.com/post/?utm_source=x&id=3#top');
    expect(a).toBe('https://example.com/post?id=3');
    expect(normalizeUrl('https://example.com/post?id=3')).toBe(a);
  });
  test('keeps the root path', () => {
    expect(normalizeUrl('https://example.com/')).toBe('https://example.com/');
  });
});

describe('arxivPaperId', () => {
  test('normalizes versions and recognized source aliases without changing the source URL', () => {
    const urls = [
      'https://arxiv.org/abs/2612.22284v2#abstract',
      'https://arxiv.org/html/2612.22284v1',
      'https://arxiv.org/pdf/2612.22284v1.pdf',
      'https://www.alphaxiv.org/abs/2612.22284?ref=feed',
      'https://doi.org/10.48550/arXiv.2612.22284',
      'https://dx.doi.org/10.48550/arXiv.2612.22284',
      'https://export.arxiv.org/abs/2612.22284',
      'https://www.alphaxiv.org/overview/2612.22284',
      'https://alphaxiv.org/pdf/2612.22284v3',
      'https://huggingface.co/papers/2612.22284',
    ];
    expect(urls.map(arxivPaperId)).toEqual(urls.map(() => '2612.22284'));
    expect(arxivPaperId('https://arxiv.org/pdf/hep-th/9901001v2.pdf')).toBe('hep-th/9901001');
  });
  test('ignores malformed URLs, lookalike domains and unrelated DOI namespaces', () => {
    for (const url of [
      'not a URL',
      'https://arxiv.org.example/abs/2612.22284',
      'https://arxiv.org/search/?query=2612.22284',
      'https://doi.org/10.1000/arXiv.2612.22284',
      'https://huggingface.co/papers',
      'https://huggingface.co/microsoft/2612.22284',
      'https://arxiv.org/abs/2612.22284v0',
    ]) expect(arxivPaperId(url)).toBeUndefined();
  });
});

// Links from the first news runs (pull request 42 and the seen list). The search titles were not stored, so each title
// is the page's headline as its URL slug gives it, or GitHub's own "Release <tag> · <owner>/<repo>".
describe('releaseKey', () => {
  test('one release gets one key from the GitHub release page and from headlines on other sites', () => {
    const playwright = [
      ['https://github.com/microsoft/playwright/releases/tag/v1.66.0', 'Release v1.66.0 · microsoft/playwright'],
      ['https://machineherald.io/article/2026-12/11-playwright-166-ships-configurable-retry-rules-project-scoped-web-servers-and-ffmpeg-free-mp4-recording-in-chromium/', 'Playwright 1.66 Ships Configurable Retry Rules, Project-Scoped Web Servers, and FFmpeg-Free MP4 Recording in Chromium'],
      ['https://testdino.com/blog/playwright-1-66-release', 'Playwright 1.66 Release'],
      ['https://changes.watch/updates/playwright-2026-12-10-v1-66-0', 'Playwright v1.66.0'],
      ['https://3chome.net/playwright-1-66/', 'Playwright 1.66: breaking changes, conditional retries, and what to check before upgrading'],
      ['https://newreleases.io/project/npm/playwright/release/1.66.0', 'playwright 1.66.0 on Node.js NPM'],
    ];
    expect(playwright.map(([url, title]) => releaseKey(url, title))).toEqual(playwright.map(() => 'release:playwright@1.66'));
    expect(releaseKey('https://github.com/microsoft/playwright-mcp/releases/tag/v0.0.87')).toBe('release:playwrightmcp@0.0.87');
    expect(releaseKey('https://burdee.com/en/news/playwright-mcp-0087-from-browser-diagnosis-to-regression-evidence-20261213', 'Playwright MCP 0.0.87: From Browser Diagnosis to Regression Evidence')).toBe('release:playwrightmcp@0.0.87');
    expect(releaseKey('https://github.com/vitest-dev/vitest/releases/tag/v5.2.0-beta.2')).toBe('release:vitest@5.2-beta2');
    expect(releaseKey('https://vuetron.io/article/vitest-v5-2-0-beta-2-expands-test-diagnostics-and-cache-work.html', 'Vitest v5.2.0-beta.2 Expands Test Diagnostics and Cache Work')).toBe('release:vitest@5.2-beta2');
  });
  test('the name is the words right before the version, whatever leads up to them', () => {
    for (const title of ['Announcing Playwright 1.66', "What's new in Playwright v1.66.0", 'Microsoft releases Playwright 1.66', 'Playwright version 1.66 is out']) {
      expect(releaseKey('https://blog.example/post', title)).toBe('release:playwright@1.66');
    }
  });
  test('another version, another tool or another pre-release is another story', () => {
    const key = (title: string) => releaseKey('https://blog.example/post', title);
    expect(key('Playwright 1.65 released')).toBe('release:playwright@1.65');
    expect(key('Playwright 1.66.1 released')).toBe('release:playwright@1.66.1');
    expect(key('Playwright MCP 1.66 released')).toBe('release:playwrightmcp@1.66');
    expect(releaseKey('https://vitejs.cn/news/2026-12-06-vitest-v5.2.0-beta.1', 'Vitest v5.2.0-beta.1')).toBe('release:vitest@5.2-beta1');
  });
  test('packages released from one repository are different tools: the package name in the tag is the tool', () => {
    const tag = (repo: string, t: string) => releaseKey(`https://github.com/${repo}/releases/tag/${encodeURIComponent(t)}`);
    expect(tag('langchain-ai/langchain', 'langchain-core==0.3.1')).toBe('release:langchaincore@0.3.1');
    expect(tag('langchain-ai/langchain', 'langchain-openai==0.3.1')).toBe('release:langchainopenai@0.3.1');
    expect(releaseKey('https://blog.example/post', 'LangChain Core 0.3.1 released')).toBe('release:langchaincore@0.3.1');
    expect(tag('microsoft/playwright', '@playwright/mcp@0.0.87')).toBe('release:playwrightmcp@0.0.87');
    expect(tag('vitest-dev/vitest', 'vitest@5.2.0-beta.2')).toBe('release:vitest@5.2-beta2');
    expect(tag('SeleniumHQ/selenium', 'selenium-4.55.0')).toBe('release:selenium@4.55');
    // A plain tag, or one that only says "release", names no package: the repository is the tool.
    for (const t of ['v1.66.0', '1.66.0', 'release-1.66.0', 'release/v1.66.0']) expect(tag('microsoft/playwright', t)).toBe('release:playwright@1.66');
  });
  test('a calendar date in a headline is not a version', () => {
    for (const title of [
      'Published 18.12.2026: our testing roundup',
      'Published 18.12.2026: flaky test survey results',
      'Roundup 2026.12.18 released',
      'Released 12.18.2026: new testing guide',
    ]) expect(releaseKey('https://blog.example/post', title)).toBeUndefined();
  });
  test('a number that starts with a year needs the tool to lead the headline and a release word', () => {
    const key = (title: string) => releaseKey('https://blog.example/post', title);
    expect(key('State of Testing 2026.1 report released')).toBeUndefined();
    expect(key('Our testing setup on PyCharm 2026.1.0')).toBeUndefined();
    expect(key('PyCharm 2026.1.0')).toBeUndefined();
    expect(key('PyCharm 2026.1 released with an AI test generator')).toBe('release:pycharm@2026.1');
    expect(key('Announcing PyCharm 2026.1.0')).toBe('release:pycharm@2026.1');
  });
  test('a calendar version in a GitHub release tag is still a release', () => {
    expect(releaseKey('https://github.com/acme/runner/releases/tag/2026.1.0')).toBe('release:runner@2026.1');
    expect(releaseKey('https://github.com/acme/runner/releases/tag/v2026.12.18')).toBe('release:runner@2026.12.18');
  });
  test('a page that only mentions a version is not a release report', () => {
    for (const [url, title] of [
      ['https://pyrastra.com/posts/playwright-166-conditional-retries-python-2026', 'Playwright 1.66 Conditional Retries in Python'],
      ['https://blog.example/a', 'We compared unit tests written by GPT 5.2 and by hand'],
      ['https://blog.example/b', 'GPT-5.2 adds flaky tests, study finds'],
      ['https://blog.example/c', 'Tests fail 4.5 times more often after AI edits, new report'],
      ['https://github.com/microsoft/playwright/issues/1660', 'Flaky retries'],
      ['not a URL', ''],
    ]) expect(releaseKey(url, title)).toBeUndefined();
  });
});

describe('releaseSourceRank', () => {
  test("the GitHub release page comes first, then the tool's own site, then everyone else", () => {
    const key = 'release:playwright@1.66';
    const rank = (url: string) => releaseSourceRank(url, key);
    expect(rank('https://github.com/microsoft/playwright/releases/tag/v1.66.0')).toBe(0);
    expect(rank('https://playwright.dev/blog/1-66')).toBe(1);
    expect(rank('https://testdino.com/blog/playwright-1-66-release')).toBe(2);
    expect(rank('https://playwrightsolutions.com/1-66')).toBe(2);
    expect(rank('https://github.com/microsoft/playwright/releases/tag/v1.65.0')).toBe(2);
  });
});

describe('sourceLabel', () => {
  test('a GitHub link names the repository', () => {
    expect(sourceLabel('https://github.com/microsoft/playwright/releases/tag/v1.65.0')).toBe('github.com/microsoft/playwright');
  });
  test('other links name the host without www', () => {
    expect(sourceLabel('https://www.testmuai.com/research/x/')).toBe('testmuai.com');
  });
});

describe('slugify', () => {
  test('makes a short, safe file name part', () => {
    expect(slugify('Playwright 1.65: a "failures-only" reporter / ../etc')).toBe('playwright-1-65-a-failures-only-reporter-etc');
  });
  test('caps the length at 60 and never ends on a dash', () => {
    const s = slugify('word '.repeat(40));
    expect(s.length).toBeLessThanOrEqual(60);
    expect(s.endsWith('-')).toBe(false);
  });
  test('falls back when nothing usable is left', () => {
    expect(slugify('!!!')).toBe('item');
  });
});

describe('similarTitles', () => {
  test('near-identical headlines match', () => {
    expect(similarTitles('Playwright 1.65 released with Bun support', 'Playwright 1.65 released, with Bun support!')).toBe(true);
  });
  test('two releases of one tool are different stories, however alike the rest of the headline', () => {
    expect(similarTitles('Playwright 1.65 released with new features for end-to-end testing teams', 'Playwright 1.66 released with new features for end-to-end testing teams')).toBe(false);
    expect(similarTitles('Playwright 1.66 released with new features for end-to-end testing teams', 'Playwright 1.66.0 released, with new features for end-to-end testing teams!')).toBe(true);
  });
  test('different stories do not', () => {
    expect(similarTitles('Playwright 1.65 released', 'Cypress adds AI test generation')).toBe(false);
  });
});

describe('toNewsMarkdown', () => {
  const item = {
    title: 'Tricky: "quotes", colons\n--- and dashes',
    url: 'https://example.com/a',
    source: 'example.com',
    date: '2026-12-10',
    category: 'tools' as const,
    score: 4,
    summary: 'Line one: has a colon.\n---\nNot front matter.',
  };
  test('writes front matter that parses back to a valid news item', () => {
    const { path, content } = toNewsMarkdown(item);
    expect(path).toBe('2026-12-10-tricky-quotes-colons-and-dashes.md');
    const fm = /^---\n([\s\S]*?)\n---\n$/.exec(content)?.[1];
    const data = newsSchema.parse(parse(fm!));
    expect(data.title).toBe(item.title);
    expect(data.summary).toBe(item.summary);
    expect(data.aiSummary).toBe(true);
  });
  test('rejects an item that does not fit the schema', () => {
    expect(() => toNewsMarkdown({ ...item, score: 9 })).toThrow();
  });
});

describe('pruneSeen', () => {
  test('forgets URLs first seen more than 60 days ago', () => {
    const now = new Date('2026-12-11T06:00:00Z');
    expect(pruneSeen({ old: '2026-10-01', recent: '2026-11-01' }, now)).toEqual({ recent: '2026-11-01' });
  });
});

describe('isBlocked', () => {
  const blocked = ['newreleases.io', '3chome.net'];
  test('matches the domain, www and other subdomains', () => {
    expect(isBlocked('https://newreleases.io/a', blocked)).toBe(true);
    expect(isBlocked('https://www.3chome.net/playwright-1-66/', blocked)).toBe(true);
    expect(isBlocked('https://api.newreleases.io/x', blocked)).toBe(true);
  });
  test('does not match look-alike domains or unparseable URLs', () => {
    expect(isBlocked('https://notnewreleases.io/a', blocked)).toBe(false);
    expect(isBlocked('https://newreleases.io.example.com/a', blocked)).toBe(false);
    expect(isBlocked('not a url', blocked)).toBe(false);
  });
  test('is case-insensitive and ignores blank entries', () => {
    expect(isBlocked('https://NewReleases.IO/a', ['NEWRELEASES.IO ', ''])).toBe(true);
    expect(isBlocked('https://a.example/', [''])).toBe(false);
  });
});

describe('sources.yaml', () => {
  test('blocks the known unreliable domains', async () => {
    const { readFile } = await import('node:fs/promises');
    const { blocked } = parse(await readFile(new URL('sources.yaml', import.meta.url), 'utf8')) as { blocked: string[] };
    expect(blocked).toEqual(expect.arrayContaining(['newreleases.io', '3chome.net', 'andrew.ooo']));
  });
});
