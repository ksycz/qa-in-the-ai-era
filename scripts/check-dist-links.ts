// Usage: node scripts/check-dist-links.ts [dir] — fails when a built page links to a page that was not built,
// for example a published page linking to a draft. Runs after every build.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { findBrokenLinks } from './check-dist-links-lib.ts';

const dir = process.argv[2] ?? 'dist';
const pages = new Map<string, string>();
const files = new Set<string>();
for (const entry of await readdir(dir, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const rel = relative(dir, join(entry.parentPath, entry.name)).split('\\').join('/');
  if (rel.endsWith('.html')) pages.set(rel, await readFile(join(dir, rel), 'utf8'));
  else files.add(rel);
}
const broken = findBrokenLinks(pages, files);
if (broken.length) {
  console.error(`Broken internal links in ${dir}:\n  ${broken.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-dist-links: ${pages.size} pages, no broken internal links`);
