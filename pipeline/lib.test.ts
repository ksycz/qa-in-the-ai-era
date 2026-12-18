import { describe, expect, test } from 'vitest';
import { parse } from 'yaml';
import { newsSchema } from '../src/content/schemas.ts';
import { arxivPaperId, isBlocked, normalizeUrl, pruneSeen, similarTitles, slugify, sourceLabel, toNewsMarkdown } from './lib.ts';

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
