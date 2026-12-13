import { describe, it, expect } from 'vitest';
import { AUDIT_AREAS, auditAreas } from './audits';

describe('auditAreas', () => {
  it('shows every topic as planned when no audit guide is built, as in production with only drafts', () => {
    const areas = auditAreas(new Set());
    expect(areas.flatMap((a) => a.topics).every((t) => t.href === undefined)).toBe(true);
  });

  it('links a topic to its guide only when that guide is built', () => {
    const topics = auditAreas(new Set(['audits-for-testers'])).flatMap((a) => a.topics);
    expect(topics.find((t) => t.guide === 'audits-for-testers')?.href).toBe('/guides/audits-for-testers');
    expect(topics.find((t) => t.guide === 'prepare-test-evidence-for-an-audit')?.href).toBeUndefined();
  });

  it('starts with being audited and maps the first article', () => {
    const first = AUDIT_AREAS[0].topics;
    expect(first[0].title).toBe('Being audited: preparing test evidence');
    expect(first.map((t) => t.guide)).toEqual(['prepare-test-evidence-for-an-audit', 'audits-for-testers']);
  });
});
