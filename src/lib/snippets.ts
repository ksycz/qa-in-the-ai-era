import { readFile } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';
import { parseLines, extractLines } from './labs';

export class SnippetNotFoundError extends Error {}

export const SNIPPETS_DIR = resolve(process.cwd(), 'snippets');

export async function loadLocalSnippet(path: string, lines?: string): Promise<string> {
  const full = resolve(SNIPPETS_DIR, path);
  const rel = relative(SNIPPETS_DIR, full);
  if (rel.startsWith('..') || isAbsolute(rel)) throw new Error(`snippet path "${path}" is outside snippets/`);
  let source: string;
  try {
    source = await readFile(full, 'utf8');
  } catch {
    throw new SnippetNotFoundError(`snippet not found: snippets/${path}`);
  }
  return lines ? extractLines(source, parseLines(lines)) : source.replace(/\n$/, '');
}
