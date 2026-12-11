import { describe, it, expect } from 'vitest';
import { findBrokenLinks } from './check-dist-links-lib';

const pages = new Map([
  ['index.html', '<a href="/guides/">g</a><a href="/news">n</a><a href="https://x.com">x</a><a href="#main">m</a>'],
  ['guides/index.html', '<a href="/guides/mutation-testing">draft</a><a href="/radar#stryker">r</a>'],
  ['news/index.html', ''],
  ['radar/index.html', ''],
]);
const assets = new Set(['_astro/a.css']);

describe('findBrokenLinks', () => {
  it('reports an internal link with no built page, naming the page it is on', () => {
    expect(findBrokenLinks(pages, assets)).toEqual(['guides/index.html → /guides/mutation-testing']);
  });
  it('accepts links to assets and ignores external and fragment-only links', () => {
    const p = new Map([['index.html', '<link href="/_astro/a.css"><a href="mailto:a@b.c">m</a><a href="#x">x</a>']]);
    expect(findBrokenLinks(p, assets)).toEqual([]);
  });
});
