import { describe, it, expect } from 'vitest';
import { findLeaks } from './check-production-dist-lib';

describe('findLeaks', () => {
  it('flags fixture and draft pages in a production build', () => {
    expect(findLeaks(['index.html', 'guides/fixture-guide/index.html', 'news/index.html'], new Map([['news/index.html', '<h2>Fixture news item 1</h2>']]))).toEqual([
      'guides/fixture-guide/index.html',
      'news/index.html (fixture news)',
    ]);
  });
  it('allows pages that talk about test fixtures', () => {
    expect(findLeaks(['guides/e2e/index.html'], new Map([['guides/e2e/index.html', '<p>Playwright fixtures set up state.</p>']]))).toEqual([]);
  });
});
