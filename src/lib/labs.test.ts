import { describe, it, expect, beforeEach } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import {
  parseLines, extractLines, rawUrl, blobUrl, loadLabFile, LabLineRangeError, LabFetchError,
} from './labs';

const lab = { id: 'quality-golden-path', repo: 'https://github.com/ksycz/quality-golden-path', commit: 'a'.repeat(40), description: '', listed: true, followsBranch: true };

describe('parseLines', () => {
  it('parses a range', () => expect(parseLines('10-24')).toEqual({ start: 10, end: 24 }));
  it('parses a single line', () => expect(parseLines('13')).toEqual({ start: 13, end: 13 }));
  it.each(['0', '5-3', 'x', '1-'])('rejects %s', (s) => expect(() => parseLines(s)).toThrow());
});

describe('extractLines', () => {
  it('returns the inclusive range', () => expect(extractLines('a\nb\nc', { start: 2, end: 3 })).toBe('b\nc'));
  it('throws when out of range, naming the line count', () => {
    expect(() => extractLines('a\nb\nc', { start: 2, end: 9 })).toThrow(LabLineRangeError);
    expect(() => extractLines('a\nb\nc', { start: 2, end: 9 })).toThrow(/3 lines/);
  });
});

describe('urls', () => {
  it('builds the raw url at the pinned commit', () => {
    expect(rawUrl(lab, 'src/x.ts')).toBe(`https://raw.githubusercontent.com/ksycz/quality-golden-path/${'a'.repeat(40)}/src/x.ts`);
  });
  it('builds the blob url with a line anchor', () => {
    expect(blobUrl(lab, 'src/x.ts', { start: 10, end: 12 })).toBe(
      `https://github.com/ksycz/quality-golden-path/blob/${'a'.repeat(40)}/src/x.ts#L10-L12`,
    );
    expect(blobUrl(lab, 'src/x.ts')).toBe(`https://github.com/ksycz/quality-golden-path/blob/${'a'.repeat(40)}/src/x.ts`);
  });
});

describe('loadLabFile', () => {
  let cacheDir: string;
  const cached = () => join(cacheDir, lab.id, lab.commit, 'src/x.ts');
  beforeEach(() => {
    cacheDir = mkdtempSync(join(tmpdir(), 'labs-'));
  });

  it('uses the cache without fetching', async () => {
    mkdirSync(dirname(cached()), { recursive: true });
    writeFileSync(cached(), 'cached');
    const fetchImpl = (() => { throw new Error('should not fetch'); }) as unknown as typeof fetch;
    expect(await loadLabFile(lab, 'src/x.ts', { fetchImpl, cacheDir })).toBe('cached');
  });

  it('fetches on a miss and writes the cache', async () => {
    const fetchImpl = (async () => new Response('fresh', { status: 200 })) as typeof fetch;
    expect(await loadLabFile(lab, 'src/x.ts', { fetchImpl, cacheDir })).toBe('fresh');
    expect(readFileSync(cached(), 'utf8')).toBe('fresh');
  });

  it('fails with lab, path and short commit when fetch fails and there is no cache', async () => {
    const fetchImpl = (async () => { throw new Error('offline'); }) as typeof fetch;
    const p = loadLabFile(lab, 'src/x.ts', { fetchImpl, cacheDir });
    await expect(p).rejects.toThrow(LabFetchError);
    await expect(loadLabFile(lab, 'src/x.ts', { fetchImpl, cacheDir })).rejects.toThrow(/quality-golden-path.*src\/x\.ts.*aaaaaaa/);
  });

  it('treats an empty file as a failure so no empty code block ships', async () => {
    const fetchImpl = (async () => new Response('', { status: 200 })) as typeof fetch;
    await expect(loadLabFile(lab, 'src/empty.ts', { fetchImpl, cacheDir })).rejects.toThrow(/empty/);
  });

  it('treats a 404 as a failure and does not cache it', async () => {
    const fetchImpl = (async () => new Response('Not Found', { status: 404 })) as typeof fetch;
    await expect(loadLabFile(lab, 'src/x.ts', { fetchImpl, cacheDir })).rejects.toThrow(/404/);
    expect(existsSync(cached())).toBe(false);
  });
});
