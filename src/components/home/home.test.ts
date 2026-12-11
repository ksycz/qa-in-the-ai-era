import { describe, it, expect, beforeAll } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import NewsTile from './NewsTile.astro';

let c: AstroContainer;
beforeAll(async () => { c = await AstroContainer.create(); });

describe('NewsTile', () => {
  it('shows an empty state with no news', async () => {
    const html = await c.renderToString(NewsTile, { props: { items: [] } });
    expect(html).toContain('No news yet');
  });
  it('lists up to two items with their category', async () => {
    const items = [1, 2, 3].map((i) => ({ title: `Item ${i}`, url: `https://example.com/${i}`, category: 'agents' as const }));
    const html = await c.renderToString(NewsTile, { props: { items } });
    expect(html).toContain('Item 1');
    expect(html).toContain('Item 2');
    expect(html).not.toContain('Item 3');
    expect(html).toContain('agents');
  });
});
