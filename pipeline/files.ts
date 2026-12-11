import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';
import type { NewsItem, Seen } from './lib.ts';
import { toNewsMarkdown } from './lib.ts';

export async function readSeen(path: string): Promise<Seen> {
  const text = await readFile(path, 'utf8').catch(() => '');
  return text.trim() ? (JSON.parse(text) as Seen) : {};
}

/** Source URLs of the news files in these folders (main's and the open PR's). */
export async function readExistingUrls(dirs: string[]): Promise<string[]> {
  const urls: string[] = [];
  for (const dir of dirs) {
    for (const f of await readdir(dir).catch(() => [] as string[])) {
      if (!f.endsWith('.md')) continue;
      const fm = /^---\n([\s\S]*?)\n---/.exec(await readFile(join(dir, f), 'utf8'))?.[1];
      const url = fm ? (parse(fm) as { url?: unknown }).url : undefined;
      if (typeof url === 'string') urls.push(url);
    }
  }
  return urls;
}

/** Writes each item as its own file; a name that's taken gets -2, -3, … Returns the file names. */
export async function writeItems(dir: string, items: NewsItem[]): Promise<string[]> {
  await mkdir(dir, { recursive: true });
  const taken = new Set(await readdir(dir));
  const names: string[] = [];
  for (const item of items) {
    const { path, content } = toNewsMarkdown(item);
    let name = path;
    for (let n = 2; taken.has(name); n++) name = path.replace(/\.md$/, `-${n}.md`);
    taken.add(name);
    await writeFile(join(dir, name), content, { flag: 'wx' });
    names.push(name);
  }
  return names;
}
