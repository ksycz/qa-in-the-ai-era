import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import type { Lab } from '../content/schemas';

export interface LineRange { start: number; end: number; }

export class LabLineRangeError extends Error {}
export class LabFetchError extends Error {}

export function parseLines(spec: string): LineRange {
  const m = /^(\d+)(?:-(\d+))?$/.exec(spec.trim());
  if (!m) throw new Error(`invalid line spec "${spec}", use "13" or "10-24"`);
  const start = Number(m[1]);
  const end = m[2] ? Number(m[2]) : start;
  if (start < 1 || end < start) throw new Error(`invalid line range "${spec}"`);
  return { start, end };
}

export function extractLines(source: string, range: LineRange): string {
  const lines = source.replace(/\n$/, '').split('\n');
  if (range.end > lines.length) {
    throw new LabLineRangeError(`lines ${range.start}-${range.end} are out of range: the file has ${lines.length} lines`);
  }
  return lines.slice(range.start - 1, range.end).join('\n');
}

function ownerRepo(lab: Lab): string {
  return new URL(lab.repo).pathname.replace(/^\/|\/$/g, '');
}

export function rawUrl(lab: Lab, path: string): string {
  return `https://raw.githubusercontent.com/${ownerRepo(lab)}/${lab.commit}/${path}`;
}

export function blobUrl(lab: Lab, path: string, range?: LineRange): string {
  const anchor = range ? `#L${range.start}-L${range.end}` : '';
  return `${lab.repo.replace(/\/$/, '')}/blob/${lab.commit}/${path}${anchor}`;
}

export const DEFAULT_CACHE_DIR = '.cache/labs';

export async function loadLabFile(
  lab: Lab,
  path: string,
  opts: { fetchImpl?: typeof fetch; cacheDir?: string } = {},
): Promise<string> {
  const { fetchImpl = fetch, cacheDir = DEFAULT_CACHE_DIR } = opts;
  const file = join(cacheDir, lab.id, lab.commit, path);
  try {
    return await readFile(file, 'utf8');
  } catch {
    // cache miss: fetch below
  }
  const where = `${lab.id}/${path}@${lab.commit.slice(0, 7)}`;
  let text: string;
  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetchImpl(rawUrl(lab, path), {
      signal: AbortSignal.timeout(15_000),
      ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    text = await res.text();
    if (text.trim() === '') throw new Error('the file is empty');
  } catch (e) {
    throw new LabFetchError(`could not load lab snippet ${where} and no cached copy exists: ${(e as Error).message}`);
  }
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, text);
  return text;
}
