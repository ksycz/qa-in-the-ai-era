// Usage: npm run check:labs — warns when a lab's pinned commit is behind its default branch.
import { readFile } from 'node:fs/promises';
import { parse } from 'yaml';
import { labStatus, type LabCheck } from './check-labs-lib.ts';

interface LabRow { id: string; repo: string; commit: string; followsBranch?: boolean; }
const labs = parse(await readFile('data/labs.yaml', 'utf8')) as LabRow[];
const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function check(lab: LabRow): Promise<LabCheck> {
  const base = { id: lab.id, pinned: lab.commit, head: lab.commit, followsBranch: lab.followsBranch };
  const repo = new URL(lab.repo).pathname.slice(1);
  const metaRes = await fetch(`https://api.github.com/repos/${repo}`, { headers, signal: AbortSignal.timeout(15_000) });
  if (!metaRes.ok) return { ...base, exists: false, apiError: `HTTP ${metaRes.status} from GitHub` };
  const meta = (await metaRes.json()) as { default_branch: string };
  const cmp = await fetch(`https://api.github.com/repos/${repo}/compare/${lab.commit}...${meta.default_branch}`, { headers, signal: AbortSignal.timeout(15_000) });
  if (cmp.status === 404) return { ...base, exists: false };
  if (!cmp.ok) return { ...base, exists: false, apiError: `HTTP ${cmp.status} from GitHub` };
  const body = (await cmp.json()) as { ahead_by: number; commits: { sha: string }[] };
  return { ...base, head: body.commits.at(-1)?.sha ?? lab.commit, exists: true, behindBy: body.ahead_by };
}

let failed = false;
for (const lab of labs) {
  let s;
  try {
    s = labStatus(await check(lab));
  } catch (e) {
    s = labStatus({ id: lab.id, pinned: lab.commit, head: lab.commit, exists: false, apiError: (e as Error).message });
  }
  console[s.level === 'error' ? 'error' : 'log'](`${s.level.toUpperCase()} ${s.message}`);
  if (s.level === 'error') failed = true;
}
process.exit(failed ? 1 : 0);
