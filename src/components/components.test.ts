import { describe, it, expect, beforeAll } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import MutantGrid from './viz/MutantGrid.astro';
import StatusLine from './ui/StatusLine.astro';
import GateBar from './ui/GateBar.astro';
import DiffHeadline from './ui/DiffHeadline.astro';

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});

describe('MutantGrid', () => {
  it('renders one cell per mutant and an accessible summary', async () => {
    const html = await container.renderToString(MutantGrid, { props: { killed: 9, survived: 3, caption: 'Demo PR' } });
    expect(html.match(/data-state="survived"/g)).toHaveLength(3);
    expect(html.match(/data-state="killed"/g)).toHaveLength(9);
    expect(html).toContain('9 killed, 3 survived, 75%, below the 80% bar');
  });
  it('says so at exactly the bar', async () => {
    const html = await container.renderToString(MutantGrid, { props: { killed: 4, survived: 1, caption: 'x' } });
    expect(html).toContain('80%, meets the 80% bar');
  });
  it('shows no mutants without NaN', async () => {
    const html = await container.renderToString(MutantGrid, { props: { killed: 0, survived: 0, caption: 'x' } });
    expect(html).toContain('no mutants');
    expect(html).not.toContain('NaN');
  });
});

describe('StatusLine', () => {
  it('prefixes items with state glyphs', async () => {
    const html = await container.renderToString(StatusLine, {
      props: { items: [{ state: 'pass', text: '11 guides' }, { state: 'fail', text: 'gate' }, { state: 'flaky', text: 'news' }] },
    });
    expect(html).toContain('✓ 11 guides');
    expect(html).toContain('✗ gate');
    expect(html).toContain('● news');
  });
});

describe('GateBar', () => {
  it('shows a failing gate', async () => {
    const html = await container.renderToString(GateBar, { props: { state: 'fail', label: 'gate · can this PR merge?', detail: '75% / 80%' } });
    expect(html).toContain('✗ gate · can this PR merge?');
    expect(html).toContain('data-state="fail"');
  });
});

describe('DiffHeadline', () => {
  it('renders del and ins', async () => {
    const html = await container.renderToString(DiffHeadline, {
      props: { before: 'Quality ', deleted: 'checked by hand', inserted: 'proven by gates', after: ', when agents write the code.' },
    });
    expect(html).toMatch(/<del[^>]*>checked by hand<\/del>/);
    expect(html).toMatch(/<ins[^>]*>proven by gates<\/ins>/);
    expect(html).toContain('<h1');
  });
});
