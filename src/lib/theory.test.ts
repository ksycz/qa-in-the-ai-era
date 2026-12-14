import { describe, it, expect } from 'vitest';
import { THEORY_AREAS, theoryAreas } from './theory';

describe('theoryAreas', () => {
  it('shows every topic as planned when no guide is built', () => {
    const areas = theoryAreas(new Set());
    expect(areas.flatMap((a) => a.topics).every((t) => t.href === undefined)).toBe(true);
  });

  it('links a topic to its guide only when that guide is built, as for a draft in production', () => {
    const topics = theoryAreas(new Set(['equivalence-partitioning'])).flatMap((a) => a.topics);
    expect(topics.find((t) => t.guide === 'equivalence-partitioning')?.href).toBe('/guides/equivalence-partitioning');
    expect(topics.find((t) => t.guide === 'test-analysis')?.href).toBeUndefined();
  });

  it('has the five areas in order', () => {
    expect(THEORY_AREAS.map((a) => a.title)).toEqual([
      'The test process', 'Planning and strategy', 'Test basis and requirements', 'Test design techniques', 'Defects',
    ]);
  });
});
