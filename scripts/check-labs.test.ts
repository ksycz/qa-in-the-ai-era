import { describe, it, expect } from 'vitest';
import { labStatus } from './check-labs-lib';

describe('labStatus', () => {
  it('is current when the pinned commit is the head', () => {
    expect(labStatus({ id: 'a', pinned: 'x'.repeat(40), head: 'x'.repeat(40), exists: true })).toEqual({ level: 'ok', message: 'a: pinned commit is current' });
  });
  it('warns when behind', () => {
    expect(labStatus({ id: 'a', pinned: '1'.repeat(40), head: '2'.repeat(40), exists: true, behindBy: 3 }).level).toBe('warn');
    expect(labStatus({ id: 'a', pinned: '1'.repeat(40), head: '2'.repeat(40), exists: true, behindBy: 3 }).message).toContain('3 commits behind');
  });
  it('errors when the pinned commit does not exist', () => {
    expect(labStatus({ id: 'a', pinned: '1'.repeat(40), head: '2'.repeat(40), exists: false }).level).toBe('error');
  });
  it('reports a GitHub API failure as an API error, not a missing commit', () => {
    const s = labStatus({ id: 'a', pinned: '1'.repeat(40), head: '1'.repeat(40), exists: false, apiError: 'HTTP 403 rate limited' });
    expect(s.level).toBe('error');
    expect(s.message).toBe('a: could not check (HTTP 403 rate limited)');
  });
  it('does not warn for a lab pinned to a pull request on purpose', () => {
    const s = labStatus({ id: 'pr9', pinned: '1'.repeat(40), head: '2'.repeat(40), exists: true, behindBy: 9, followsBranch: false });
    expect(s).toEqual({ level: 'ok', message: 'pr9: pinned to a pull request on purpose' });
  });
});
