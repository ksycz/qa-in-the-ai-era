// Usage: npm run check:lab-drift [-- <lab id>]
// Before bumping a lab's pinned commit: lists every code excerpt and lab link on the site whose file
// changed between the pinned commit and the lab's newest commit, and says what to fix.
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';
import { findLabRefs, classify, describe, type LabRef, type FileChange } from './lab-drift-lib.ts';
import { GATE_LAB, GATE_WORKFLOW } from '../src/lib/gate.ts';

interface LabRow { id: string; repo: string; commit: string; followsBranch?: boolean; }
const only = process.argv[2];
const labs = (parse(await readFile('data/labs.yaml', 'utf8')) as LabRow[]).filter((l) => !only || l.id === only);
const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function github<T>(path: string): Promise<T> {
  const res = await fetch(`https://api.github.com/${path}`, { headers, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} from GitHub for ${path}`);
  return (await res.json()) as T;
}

async function mdxFiles(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await mdxFiles(p)));
    else if (e.name.endsWith('.mdx')) out.push(p);
  }
  return out;
}

const refs: LabRef[] = [];
for (const f of await mdxFiles('src/content')) refs.push(...findLabRefs(f, await readFile(f, 'utf8')));
// The Quality gates tab reads the whole workflow to draw its stages.
refs.push({ page: 'src/pages/quality-gates (gate stages)', line: 0, lab: GATE_LAB, path: GATE_WORKFLOW });

let failed = false;
for (const lab of labs) {
  if (lab.followsBranch === false) { console.log(`\n${lab.id}: pinned to a pull request on purpose, skipped`); continue; }
  const repo = new URL(lab.repo).pathname.slice(1);
  try {
    const meta = await github<{ default_branch: string }>(`repos/${repo}`);
    const head = (await github<{ commit: { sha: string } }>(`repos/${repo}/branches/${meta.default_branch}`)).commit.sha;
    if (head === lab.commit) { console.log(`\n${lab.id}: pinned commit is current`); continue; }
    const cmp = await github<{ ahead_by: number; files?: { filename: string; previous_filename?: string; status: string; patch?: string }[] }>(
      `repos/${repo}/compare/${lab.commit}...${head}`,
    );
    const changes = new Map<string, FileChange>();
    for (const f of cmp.files ?? []) {
      if (f.status === 'renamed' && f.previous_filename) changes.set(f.previous_filename, { status: 'renamed', newPath: f.filename, patch: f.patch });
      else changes.set(f.filename, { status: f.status, patch: f.patch });
    }

    console.log(`\n${lab.id}: ${lab.commit.slice(0, 7)} → ${head.slice(0, 7)} (${cmp.ahead_by} commits, ${changes.size} files changed)`);
    console.log(`  To bump, set commit: ${head} in data/labs.yaml, then fix the lines below.`);
    const mine = refs.filter((r) => r.lab === lab.id);
    let shown = 0;
    for (const r of mine) {
      const d = classify(r.lines, changes.get(r.path));
      if (d.kind === 'unchanged') continue;
      shown += 1;
      console.log(`  ${r.page}${r.line ? `:${r.line}` : ''}\n    ${describe(r, d)}`);
    }
    console.log(shown ? `  ${shown} of ${mine.length} references need a look.` : `  All ${mine.length} references are unchanged: bumping only needs the new commit.`);
  } catch (e) {
    failed = true;
    console.error(`\n${lab.id}: could not check (${(e as Error).message})`);
  }
}
console.log('\nAlso reread any text on the pages that describes these files, and anything marked "planned" that may now be built.');
process.exit(failed ? 1 : 0);
