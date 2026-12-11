// Usage: node scripts/check-production-dist.ts [dir] — fails if test fixtures or fixture drafts are in a production build.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { findLeaks } from './check-production-dist-lib.ts';

const dir = process.argv[2] ?? 'dist';
const paths: string[] = [];
const html = new Map<string, string>();
for (const e of await readdir(dir, { recursive: true, withFileTypes: true })) {
  if (!e.isFile() || !e.name.endsWith('.html')) continue;
  const rel = relative(dir, join(e.parentPath, e.name)).split('\\').join('/');
  paths.push(rel);
  html.set(rel, await readFile(join(dir, rel), 'utf8'));
}
const leaks = findLeaks(paths, html);
if (leaks.length) {
  console.error(`Test content in the production build:\n  ${leaks.join('\n  ')}`);
  process.exit(1);
}
console.log('check-production-dist: no test content');
