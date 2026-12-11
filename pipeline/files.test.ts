import { mkdtemp, readdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { readExistingUrls, readSeen, writeItems } from './files.ts';

const item = { title: 'Same title', url: 'https://a.example/1', source: 'a.example', date: '2026-12-10', category: 'tools' as const, score: 4, summary: 'S.' };

describe('files', () => {
  test('readSeen: a missing or empty file is an empty map', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'news-'));
    expect(await readSeen(join(dir, 'nope.json'))).toEqual({});
    await writeFile(join(dir, 'seen.json'), JSON.stringify({ 'https://a.example/1': '2026-12-01' }));
    expect(await readSeen(join(dir, 'seen.json'))).toEqual({ 'https://a.example/1': '2026-12-01' });
  });

  test('readExistingUrls: reads the source url of every news file, and ignores missing folders', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'news-'));
    await writeFile(join(dir, 'x.md'), '---\ntitle: X\nurl: https://b.example/2\n---\n');
    expect(await readExistingUrls([dir, join(dir, 'missing')])).toEqual(['https://b.example/2']);
  });

  test('writeItems: never overwrites a file with the same name', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'news-'));
    const paths = await writeItems(dir, [item, { ...item, url: 'https://a.example/2' }]);
    expect(paths).toEqual(['2026-12-10-same-title.md', '2026-12-10-same-title-2.md']);
    expect((await readdir(dir)).sort()).toEqual([...paths].sort());
    expect(await readFile(join(dir, paths[1]), 'utf8')).toContain('https://a.example/2');
  });
});
