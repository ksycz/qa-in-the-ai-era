// Usage: npm run check:news — every news item's source link must open and stay on its own site.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';
import { checkNewsSource } from './check-news-lib.ts';

const dir = process.argv[2] ?? 'src/content/news';
const files = (await readdir(dir).catch(() => [] as string[])).filter((f) => f.endsWith('.md'));
let failed = 0;
for (const f of files) {
  const fm = /^---\n([\s\S]*?)\n---/.exec(await readFile(join(dir, f), 'utf8'))?.[1];
  const url = fm ? (parse(fm) as { url?: string }).url : undefined;
  if (!url) {
    console.error(`ERROR ${f}: no source url`);
    failed++;
    continue;
  }
  const r = await checkNewsSource(url);
  if (r.ok) console.log(`OK    ${f}: ${url}`);
  else {
    console.error(`ERROR ${f}: ${url} — ${r.reason}`);
    failed++;
  }
}
console.log(`check-news: ${files.length} items, ${failed} broken`);
process.exit(failed ? 1 : 0);
