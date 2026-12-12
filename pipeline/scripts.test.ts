// prepare.sh and publish.sh against a local bare repository and a fake `gh`.
import { execFileSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { beforeEach, describe, expect, test } from 'vitest';

const here = resolve('pipeline');
let root: string;
let origin: string;
let env: NodeJS.ProcessEnv;
let runNo = 0;

const sh = (cmd: string, cwd = root, extra: NodeJS.ProcessEnv = {}) =>
  execFileSync('bash', ['-c', cmd], { cwd, env: { ...env, ...extra }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const git = (args: string) => sh(`git ${args}`).trim();
const ls = (ref: string) => git(`--git-dir=${origin} ls-tree --name-only ${ref} src/content/news/`).split('\n').map((p) => p.split('/').pop());
const ghCalls = () => (existsSync(join(root, 'gh.log')) ? readFileSync(join(root, 'gh.log'), 'utf8') : '');

/** One workflow run: prepare, add files and a seen list, maybe interfere, publish. Returns prepare's open=… */
function run(files: string[], seen: Record<string, string>, between?: () => void) {
  const work = join(root, `work${++runNo}`);
  const clone = join(root, `clone${runNo}`);
  mkdirSync(work);
  git(`clone -q ${origin} ${clone}`);
  const open = sh(`"${here}/prepare.sh"`, clone, { WORK: work }).trim().replace(/^open=/, '');
  for (const f of files) writeFileSync(join(work, 'pending/src/content/news', f), `---\nurl: https://x.example/${f}\n---\n`);
  writeFileSync(join(work, 'seen.json'), JSON.stringify(seen));
  writeFileSync(join(work, 'report.md'), 'report');
  between?.();
  sh(`"${here}/publish.sh"`, clone, { WORK: work, OPEN: open, PUSH_URL: origin });
  return open;
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'news-scripts-'));
  origin = join(root, 'origin.git');
  mkdirSync(join(root, 'bin'));
  const gh = join(root, 'bin', 'gh');
  writeFileSync(
    gh,
    `#!/usr/bin/env bash
echo "gh $*" >> "${root}/gh.log"
if [ "$1 $2" = "pr comment" ]; then
  echo "token=\${GH_TOKEN:-}" >> "${root}/comments.log"
  while [ $# -gt 0 ]; do [ "$1" = "--body-file" ] && cat "$2" >> "${root}/comments.log"; shift; done
  exit 0
fi
case "$1 $2" in
  "pr list") cat "${root}/open" 2>/dev/null || true ;;
  "pr view") cat "${root}/state" 2>/dev/null || echo OPEN ;;
  "pr create") echo "https://github.com/o/r/pull/8" ;;
esac
`,
  );
  chmodSync(gh, 0o755);
  env = {
    ...process.env,
    PATH: `${join(root, 'bin')}:${process.env.PATH}`,
    GITHUB_REPOSITORY: 'o/r',
    GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t',
    GIT_CONFIG_GLOBAL: '/dev/null',
  };
  const seed = join(root, 'seed');
  mkdirSync(join(seed, 'src/content/news'), { recursive: true });
  writeFileSync(join(seed, 'src/content/news/a.md'), '---\nurl: https://a.example\n---\n');
  sh('git init -q -b main && git add . && git commit -qm init', seed);
  git(`clone -q --bare ${seed} ${origin}`);
});

const comments = () => (existsSync(join(root, 'comments.log')) ? readFileSync(join(root, 'comments.log'), 'utf8') : '');

describe('news workflow scripts', () => {
  test('the report comment comes from the comment token and mentions the owner, so GitHub emails them', { timeout: 30_000 }, () => {
    env = { ...env, GH_TOKEN: 'owner-pat', COMMENT_TOKEN: 'bot-token', NOTIFY: 'ksycz' };
    run(['b.md', 'c.md'], { b: 'd', c: 'd' });
    expect(comments()).toContain('token=bot-token');
    expect(comments()).toContain('@ksycz 2 new news item(s) to review.');
    expect(comments()).toContain('report');
  });

  test('without NOTIFY or COMMENT_TOKEN the comment is the plain report, sent with GH_TOKEN', { timeout: 30_000 }, () => {
    env = { ...env, GH_TOKEN: 'owner-pat' };
    run(['b.md'], { b: 'd' });
    expect(comments()).toContain('token=owner-pat');
    expect(comments()).not.toContain('@');
  });

  test('no new items: no comment, so no email', { timeout: 30_000 }, () => {
    env = { ...env, COMMENT_TOKEN: 'bot-token', NOTIFY: 'ksycz' };
    run([], {});
    expect(comments()).toBe('');
  });

  test('first run: opens the PR with the new item and saves the seen list', { timeout: 30_000 }, () => {
    expect(run(['b.md'], { 'https://x.example/b.md': '2026-12-11' })).toBe('');
    expect(ls('news/pending')).toEqual(['a.md', 'b.md']);
    expect(JSON.parse(git(`--git-dir=${origin} show news-state:seen.json`))).toEqual({ 'https://x.example/b.md': '2026-12-11' });
    expect(ghCalls()).toContain('gh pr create');
  });

  test('with the PR open: adds to it without rewriting it, and comments', { timeout: 30_000 }, () => {
    run(['b.md'], { b: 'd' });
    const before = git(`--git-dir=${origin} rev-parse news/pending`);
    writeFileSync(join(root, 'open'), '8');
    expect(run(['c.md'], { b: 'd', c: 'd' })).toBe('8');
    expect(ls('news/pending')).toEqual(['a.md', 'b.md', 'c.md']);
    expect(git(`--git-dir=${origin} merge-base --is-ancestor ${before} news/pending && echo yes`)).toBe('yes');
    expect(ghCalls().match(/gh pr create/g)).toHaveLength(1);
    expect(ghCalls()).toContain('gh pr comment 8');
  });

  test('PR merged during the run: today\'s items go to a fresh PR from main, not lost', { timeout: 30_000 }, () => {
    run(['b.md'], { b: 'd' });
    writeFileSync(join(root, 'open'), '8');
    run(['c.md'], { b: 'd', c: 'd' }, () => {
      git(`--git-dir=${origin} update-ref refs/heads/main refs/heads/news/pending`); // the owner merges b
      writeFileSync(join(root, 'state'), 'MERGED');
    });
    expect(ls('news/pending')).toEqual(['a.md', 'b.md', 'c.md']);
    expect(git(`--git-dir=${origin} rev-parse news/pending~1`)).toBe(git(`--git-dir=${origin} rev-parse main`));
    expect(ghCalls().match(/gh pr create/g)).toHaveLength(2);
  });

  test('nothing new and the same seen list: pushes nothing', { timeout: 30_000 }, () => {
    run(['b.md'], { b: 'd' });
    const state = git(`--git-dir=${origin} rev-parse news-state`);
    const pending = git(`--git-dir=${origin} rev-parse news/pending`);
    writeFileSync(join(root, 'open'), '8');
    run([], { b: 'd' });
    expect(git(`--git-dir=${origin} rev-parse news-state`)).toBe(state);
    expect(git(`--git-dir=${origin} rev-parse news/pending`)).toBe(pending);
  });

  test('prepare stops when the seen list exists but cannot be read, instead of starting from an empty one', { timeout: 30_000 }, () => {
    // news-state exists, but without a readable seen.json (stands in for any failed read).
    git(`--git-dir=${origin} update-ref refs/heads/news-state refs/heads/main`);
    const clone = join(root, 'clone-bad');
    git(`clone -q ${origin} ${clone}`);
    const work = join(root, 'work-bad');
    mkdirSync(work);
    expect(() => sh(`"${here}/prepare.sh"`, clone, { WORK: work })).toThrow();
    expect(existsSync(join(work, 'seen.json')) && readFileSync(join(work, 'seen.json'), 'utf8').trim() === '{}').toBe(false);
  });

  test('prepare stops when it cannot reach the repository', { timeout: 30_000 }, () => {
    const clone = join(root, 'clone-gone');
    git(`clone -q ${origin} ${clone}`);
    sh(`git remote set-url origin ${join(root, 'nowhere.git')}`, clone);
    const work = join(root, 'work-gone');
    mkdirSync(work);
    expect(() => sh(`"${here}/prepare.sh"`, clone, { WORK: work })).toThrow();
  });
});
