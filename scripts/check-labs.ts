// Usage: npm run check:labs — warns when a lab's pinned commit is behind its default branch.
import { readFile } from 'node:fs/promises';
import { parse } from 'yaml';
import { labStatus } from './check-labs-lib.ts';

interface LabRow { id: string; repo: string; commit: string; }
const labs = parse(await readFile('data/labs.yaml', 'utf8')) as LabRow[];
const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

let failed = false;
for (const lab of labs) {
  const repo = new URL(lab.repo).pathname.slice(1);
  const meta = await fetch(`https://api.github.com/repos/${repo}`, { headers }).then((r) => r.json());
  const cmp = await fetch(`https://api.github.com/repos/${repo}/compare/${lab.commit}...${meta.default_branch}`, { headers });
  const body = cmp.ok ? await cmp.json() : null;
  const head = body?.commits?.at(-1)?.sha ?? lab.commit;
  const s = labStatus({ id: lab.id, pinned: lab.commit, head, exists: cmp.ok, behindBy: body?.ahead_by });
  console[s.level === 'error' ? 'error' : 'log'](`${s.level.toUpperCase()} ${s.message}`);
  if (s.level === 'error') failed = true;
}
process.exit(failed ? 1 : 0);
