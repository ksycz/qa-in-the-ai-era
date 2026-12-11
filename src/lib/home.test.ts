import { describe, it, expect } from 'vitest';
import { countLabel, homeStats } from './home';

const pub = { data: { status: 'published' as const } };
const draft = { data: { status: 'draft' as const } };
const news = (iso: string) => ({ data: { date: new Date(iso) } });
const today = new Date('2026-12-11T10:00:00Z');

describe('homeStats', () => {
  it('reports no news yet when there is none', () => {
    expect(homeStats([pub], [pub, pub], [], today, {})).toEqual({ guides: 1, testTypes: 2, newsLine: { state: 'info', text: 'no news yet' } });
  });
  it('says news updated today for an item dated today (UTC)', () => {
    expect(homeStats([], [], [news('2026-12-11')], today, {}).newsLine).toEqual({ state: 'flaky', text: 'news updated today' });
  });
  it('counts days since the newest item', () => {
    expect(homeStats([], [], [news('2026-12-01'), news('2026-12-08')], today, {}).newsLine.text).toBe('news updated 3d ago');
  });
  it('does not count drafts in production', () => {
    expect(homeStats([pub, draft], [draft], [], today, {}).guides).toBe(1);
    expect(homeStats([pub, draft], [draft], [], today, {}).testTypes).toBe(0);
  });
});

describe('countLabel', () => {
  it('uses the singular for exactly one', () => {
    expect(countLabel(1, 'guide', 'guides')).toBe('1 guide');
    expect(countLabel(0, 'guide', 'guides')).toBe('0 guides');
    expect(countLabel(2, 'test type', 'test types')).toBe('2 test types');
  });
});
