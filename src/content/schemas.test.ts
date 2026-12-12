import { describe, it, expect } from 'vitest';
import { guideSchema, testTypeSchema, newsSchema, labSchema, radarSchema } from './schemas';

const guide = {
  title: 'Mutation testing',
  description: 'Why green tests are not proof.',
  section: 'quality-gates',
  order: 1,
  tldr: 'Coverage asks whether a line ran.',
  author: 'Katarzyna Vaňous',
  reviewed: '2026-12-11',
  tags: ['mutation'],
  labs: [{ lab: 'quality-golden-path', label: 'Demo PR', pr: 9 }],
  status: 'published',
};

describe('guideSchema', () => {
  it('accepts a valid guide and coerces reviewed to a Date', () => {
    const g = guideSchema.parse(guide);
    expect(g.reviewed).toBeInstanceOf(Date);
  });
  it('rejects a guide without reviewed', () => {
    const { reviewed: _r, ...rest } = guide;
    expect(guideSchema.safeParse(rest).success).toBe(false);
  });
  it('rejects an unknown section', () => {
    expect(guideSchema.safeParse({ ...guide, section: 'misc' }).success).toBe(false);
  });
  it('accepts a concept or how-to page with its pair', () => {
    expect(guideSchema.parse({ ...guide, format: 'how-to', pair: 'mutation-testing' }).format).toBe('how-to');
    expect(guideSchema.parse(guide).format).toBeUndefined();
  });
  it('rejects an unknown format', () => {
    expect(guideSchema.safeParse({ ...guide, format: 'tutorial' }).success).toBe(false);
  });
  it('rejects a pair without a format', () => {
    expect(guideSchema.safeParse({ ...guide, pair: 'mutation-testing' }).success).toBe(false);
  });
});

describe('testTypeSchema', () => {
  it('requires a question and tools', () => {
    const tt = {
      title: 'Unit', description: 'd', layer: 'unit', what: 'Tests one unit.', ai: ['Agents write many.', 'Check the expected values.'], question: 'Does the logic work?',
      whenYes: ['pure logic'], whenNo: ['UI layout'],
      tools: { primary: { name: 'Vitest', radar: 'vitest' }, alternatives: [{ name: 'Jest' }] },
      kind: 'functional', gateJobs: ['fast'],
      author: 'K', reviewed: '2026-12-11', tags: [], labs: [], status: 'draft',
    };
    expect(testTypeSchema.safeParse(tt).success).toBe(true);
    const { question: _q, ...noQ } = tt;
    expect(testTypeSchema.safeParse(noQ).success).toBe(false);
  });
  it('needs functional or non-functional; the gate stage is optional', () => {
    const tt = {
      title: 'Unit', description: 'd', layer: 'unit', what: 'w', question: 'q', whenYes: ['y'], whenNo: ['n'], ai: ['a', 'b'],
      tools: { primary: { name: 'Vitest' } }, author: 'K', reviewed: '2026-12-11', status: 'draft',
    };
    expect(testTypeSchema.safeParse(tt).success).toBe(false);
    expect(testTypeSchema.safeParse({ ...tt, kind: 'manual' }).success).toBe(false);
    expect(testTypeSchema.safeParse({ ...tt, kind: 'non-functional' }).success).toBe(true);
    expect(testTypeSchema.parse({ ...tt, kind: 'functional' }).gateJobs).toEqual([]);
    expect(testTypeSchema.parse({ ...tt, kind: 'functional' }).gateFit).toEqual([]);
    expect(testTypeSchema.parse({ ...tt, kind: 'functional', gateFit: ['fast'] }).gateFit).toEqual(['fast']);
    expect(testTypeSchema.safeParse({ ...tt, kind: 'functional', layer: 'across', gateJobs: ['fast', 'e2e'] }).success).toBe(true);
  });
  it('needs 2 to 4 points on what changes with AI', () => {
    const tt = {
      title: 'Unit', description: 'd', layer: 'unit', what: 'w', question: 'q', whenYes: ['y'], whenNo: ['n'],
      tools: { primary: { name: 'Vitest' } }, kind: 'functional', author: 'K', reviewed: '2026-12-11', status: 'draft',
    };
    expect(testTypeSchema.safeParse({ ...tt, ai: 'One paragraph.' }).success).toBe(false);
    expect(testTypeSchema.safeParse({ ...tt, ai: ['Only one.'] }).success).toBe(false);
    expect(testTypeSchema.safeParse({ ...tt, ai: ['a', 'b', 'c', 'd', 'e'] }).success).toBe(false);
    expect(testTypeSchema.safeParse({ ...tt, ai: ['a', 'b'] }).success).toBe(true);
  });
});

describe('newsSchema', () => {
  const item = {
    title: 't', url: 'https://example.com/a', source: 'example.com', date: '2026-12-10',
    category: 'agents', score: 5, summary: 's', aiSummary: true,
  };
  it('accepts a valid item', () => expect(newsSchema.safeParse(item).success).toBe(true));
  it('rejects score 6', () => expect(newsSchema.safeParse({ ...item, score: 6 }).success).toBe(false));
  it('rejects a non-URL url', () => expect(newsSchema.safeParse({ ...item, url: 'not a url' }).success).toBe(false));
});

describe('labSchema', () => {
  const lab = { id: 'quality-golden-path', repo: 'https://github.com/ksycz/quality-golden-path', commit: 'a'.repeat(40), description: 'd' };
  it('accepts a 40-hex commit', () => expect(labSchema.safeParse(lab).success).toBe(true));
  it('rejects a branch name as commit', () => expect(labSchema.safeParse({ ...lab, commit: 'main' }).success).toBe(false));
});

describe('radarSchema', () => {
  it('rejects an unknown ring', () => {
    const r = { id: 'x', name: 'X', ring: 'maybe', area: 'e2e', what: 'w', why: 'y', pages: [] };
    expect(radarSchema.safeParse(r).success).toBe(false);
  });
});
