import { describe, it, expect } from 'vitest';
import { parseRoadmap } from './roadmap';

const md = `# Roadmap

Intro text.

## Done
- Site foundation
  - nested detail
- Mutation testing guide

## Next
- News pipeline

## Later
- Semantic search

## Left out on purpose
- Accounts
`;

describe('parseRoadmap', () => {
  it('reads the four sections', () => {
    const r = parseRoadmap(md);
    expect(r.done.map((i) => i.text)).toEqual(['Site foundation — nested detail', 'Mutation testing guide']);
    expect(r.next).toEqual([{ text: 'News pipeline' }]);
    expect(r.later).toEqual([{ text: 'Semantic search' }]);
    expect(r.leftOut).toEqual([{ text: 'Accounts' }]);
    expect(r.warnings).toEqual([]);
  });
  it('gives an empty list for a missing section', () => {
    expect(parseRoadmap(md.replace(/## Later\n- Semantic search\n/, '')).later).toEqual([]);
  });
  it('warns about an unknown heading and ignores its items', () => {
    const r = parseRoadmap(`${md}\n## Someday\n- Maybe\n`);
    expect(r.warnings).toEqual(['ROADMAP.md: unknown section "Someday" ignored']);
    expect(JSON.stringify(r)).not.toContain('Maybe');
  });
  it('matches headings case-insensitively', () => {
    expect(parseRoadmap('## NEXT\n- x\n').next).toEqual([{ text: 'x' }]);
  });
});
