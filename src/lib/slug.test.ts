import { describe, it, expect } from 'vitest';
import { slugify } from './slug';

describe('slugify', () => {
  it('turns a heading into an id', () => {
    expect(slugify('Checks in production')).toBe('checks-in-production');
  });
  it('drops punctuation and accents, and trims dashes', () => {
    expect(slugify('  Logs, metrics & traces! ')).toBe('logs-metrics-traces');
    expect(slugify('Vaňous')).toBe('vanous');
  });
});
