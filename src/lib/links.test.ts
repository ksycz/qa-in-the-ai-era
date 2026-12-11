import { describe, it, expect } from 'vitest';
import { assertLinksResolve, isVisible, readingMinutes, formatReviewed } from './links';

describe('assertLinksResolve', () => {
  it('passes when all targets are known', () => {
    expect(() => assertLinksResolve([{ from: 'radar:stryker', to: 'guides/mutation-testing' }], new Set(['guides/mutation-testing']))).not.toThrow();
  });
  it('lists every missing target with its source', () => {
    expect(() =>
      assertLinksResolve(
        [{ from: 'radar:stryker', to: 'guides/nope' }, { from: 'test-types/unit', to: 'radar:jest' }],
        new Set(['guides/mutation-testing']),
      ),
    ).toThrow(/radar:stryker → guides\/nope[\s\S]*test-types\/unit → radar:jest/);
  });
});

describe('isVisible', () => {
  it('shows published entries', () => expect(isVisible({ status: 'published' }, {})).toBe(true));
  it('hides drafts in production builds', () => expect(isVisible({ status: 'draft' }, {})).toBe(false));
  it('shows drafts when INCLUDE_DRAFTS=1', () => expect(isVisible({ status: 'draft' }, { INCLUDE_DRAFTS: '1' })).toBe(true));
});

describe('readingMinutes', () => {
  it('is at least 1', () => expect(readingMinutes('one two')).toBe(1));
  it('uses 230 words per minute', () => expect(readingMinutes(Array(690).fill('w').join(' '))).toBe(3));
});

describe('formatReviewed', () => {
  it('formats as day month year', () => expect(formatReviewed(new Date('2026-12-11'))).toBe('11 Dec 2026'));
});
