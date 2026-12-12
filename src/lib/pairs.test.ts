import { describe, it, expect } from 'vitest';
import { pairProblems } from './pairs';

const concept = { id: 'a', format: 'concept' as const, pair: 'a-how-to' };
const howTo = { id: 'a-how-to', format: 'how-to' as const, pair: 'a' };

describe('pairProblems', () => {
  it('accepts a concept page and a how-to that point at each other', () => {
    expect(pairProblems([concept, howTo, { id: 'plain' }])).toEqual([]);
  });
  it('names a pair that points to no guide', () => {
    expect(pairProblems([{ ...concept, pair: 'gone' }])).toEqual(['guides/a: pair "gone" is not a guide']);
  });
  it('names a pair that does not point back', () => {
    expect(pairProblems([concept, { ...howTo, pair: 'other' }, { id: 'other' }])).toContain('guides/a: pair "a-how-to" does not point back');
  });
  it('names two pages of the same format', () => {
    expect(pairProblems([concept, { ...howTo, format: 'concept' }])).toContain('guides/a: pair "a-how-to" is also a concept page');
  });
});
