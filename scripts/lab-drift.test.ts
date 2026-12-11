import { describe, it, expect } from 'vitest';
import { findLabRefs, parsePatch, classify } from './lab-drift-lib';

describe('findLabRefs', () => {
  it('finds snippets with their line ranges, in any attribute order', () => {
    const mdx = [
      '---',
      'title: X',
      '---',
      'Text',
      '<LabSnippet lab="gp" path="a.ts" lines="10-12" mark="2" />',
      '<LabSnippet path="b.yml" lang="txt" lab="gp" />',
    ].join('\n');
    expect(findLabRefs('guides/x.mdx', mdx)).toEqual([
      { page: 'guides/x.mdx', line: 5, lab: 'gp', path: 'a.ts', lines: { start: 10, end: 12 } },
      { page: 'guides/x.mdx', line: 6, lab: 'gp', path: 'b.yml' },
    ]);
  });
  it('finds lab links with a path in the front matter', () => {
    const mdx = ['---', 'labs:', '  - lab: gp', '    label: Guard', '    path: .claude/hooks/guard.ts', '  - lab: gp', '    pr: 28', '---'].join('\n');
    expect(findLabRefs('p.mdx', mdx)).toEqual([{ page: 'p.mdx', line: 5, lab: 'gp', path: '.claude/hooks/guard.ts' }]);
  });
});

describe('parsePatch', () => {
  it('records deleted old lines and where new lines were inserted', () => {
    const patch = ['@@ -2,4 +2,5 @@', ' a', '-b', '+B', '+B2', ' c', ' d'].join('\n');
    // old line 3 ("b") deleted; two lines inserted before old line 4 ("c").
    expect(parsePatch(patch)).toEqual({ deleted: [3], insertedBefore: [4, 4] });
  });
  it('handles several hunks and a hunk at the end of the file', () => {
    const patch = ['@@ -1,2 +1,1 @@', '-x', ' y', '@@ -10,1 +9,2 @@', ' z', '+w'].join('\n');
    expect(parsePatch(patch)).toEqual({ deleted: [1], insertedBefore: [11] });
  });
});

describe('classify', () => {
  const range = { start: 10, end: 14 };
  it('is unchanged when the file did not change', () => {
    expect(classify(range, undefined)).toEqual({ kind: 'unchanged' });
  });
  it('is moved when lines were only added or removed above the range', () => {
    const patch = ['@@ -2,2 +2,4 @@', ' a', '+n1', '+n2', '+n3', ' b'].join('\n');
    expect(classify(range, { status: 'modified', patch })).toEqual({ kind: 'moved', now: { start: 13, end: 17 } });
  });
  it('is unchanged when edits are only below the range', () => {
    const patch = ['@@ -20,1 +20,2 @@', ' a', '+b'].join('\n');
    expect(classify(range, { status: 'modified', patch })).toEqual({ kind: 'unchanged' });
  });
  it('is changed when a line inside the range was deleted or replaced', () => {
    const patch = ['@@ -11,2 +11,2 @@', '-old', '+new', ' same'].join('\n');
    expect(classify(range, { status: 'modified', patch }).kind).toBe('changed');
  });
  it('is changed when a line was inserted inside the range, but not right above it', () => {
    expect(classify(range, { status: 'modified', patch: ['@@ -12,1 +12,2 @@', '+in', ' x'].join('\n') }).kind).toBe('changed');
    expect(classify(range, { status: 'modified', patch: ['@@ -10,1 +10,2 @@', '+above', ' x'].join('\n') })).toEqual({ kind: 'moved', now: { start: 11, end: 15 } });
  });
  it('reports a deleted or renamed file', () => {
    expect(classify(range, { status: 'removed' })).toEqual({ kind: 'deleted' });
    expect(classify(range, { status: 'renamed', newPath: 'b.ts', patch: '' })).toEqual({ kind: 'renamed', newPath: 'b.ts' });
  });
  it('asks for a manual look when the whole file is used, or GitHub sent no patch', () => {
    expect(classify(undefined, { status: 'modified', patch: '@@ -1 +1 @@\n-a\n+b' })).toEqual({ kind: 'file-changed' });
    expect(classify(range, { status: 'modified' })).toEqual({ kind: 'file-changed' });
  });
});
