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
});
