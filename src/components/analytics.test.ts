import { describe, it, expect, beforeAll } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import Analytics from './Analytics.astro';

let c: AstroContainer;
beforeAll(async () => { c = await AstroContainer.create(); });

describe('Analytics', () => {
  it('renders nothing without a token', async () => {
    expect(await c.renderToString(Analytics, { props: { token: undefined } })).not.toContain('cloudflareinsights');
    expect(await c.renderToString(Analytics, { props: { token: '' } })).not.toContain('cloudflareinsights');
  });
  it('renders exactly one beacon with a token', async () => {
    const html = await c.renderToString(Analytics, { props: { token: 'test' } });
    expect(html.match(/static\.cloudflareinsights\.com\/beacon\.min\.js/g)).toHaveLength(1);
    expect(html).toContain('data-cf-beacon="{&quot;token&quot;:&quot;test&quot;}"');
  });
});
