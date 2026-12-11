import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

describe('stryker example', () => {
  const cfg = readFileSync('snippets/mutation/stryker.config.mjs', 'utf8');
  it('does not mutate test files', () => expect(cfg).toContain("'!src/**/*.test.ts'"));
  it('does not claim incremental mode mutates only changed code', () => expect(cfg).not.toMatch(/incremental/));
});

describe('deploy workflow', () => {
  const wf = parse(readFileSync('.github/workflows/deploy.yml', 'utf8'));
  it('deploys only after CI succeeds on main', () => {
    expect(wf.on.workflow_run).toEqual({ workflows: ['ci'], types: ['completed'], branches: ['main'] });
    expect(wf.jobs.deploy.if).toContain("github.event.workflow_run.conclusion == 'success'");
  });
  it('never exposes the Cloudflare token to the build', () => {
    expect(JSON.stringify(wf.jobs.deploy.env ?? {})).not.toContain('CLOUDFLARE_API_TOKEN');
    const withToken = wf.jobs.deploy.steps.filter((s: { env?: object }) => JSON.stringify(s.env ?? {}).includes('CLOUDFLARE_API_TOKEN'));
    expect(withToken.length).toBeGreaterThan(0);
    expect(withToken.every((s: { run?: string; id?: string }) => s.run?.includes('wrangler') || s.id === 'gate')).toBe(true);
  });
});
