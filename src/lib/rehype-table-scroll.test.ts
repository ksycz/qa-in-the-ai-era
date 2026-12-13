import { describe, it, expect } from 'vitest';
import { rehypeTableScroll } from './rehype-table-scroll';

type Node = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: Node[] };
const text = (value: string): Node => ({ type: 'text', value });
const el = (tagName: string, children: Node[] = [], properties: Record<string, unknown> = {}): Node => ({ type: 'element', tagName, properties, children });
const row = (tag: 'th' | 'td', cells: string[]) => el('tr', cells.map((c) => el(tag, [text(c)])));
const table = (head: string[], body: string[][], caption?: string) =>
  el('table', [...(caption ? [el('caption', [text(caption)])] : []), el('thead', [row('th', head)]), el('tbody', body.map((r) => row('td', r)))]);
const run = (children: Node[]) => {
  const tree: Node = { type: 'root', children };
  rehypeTableScroll()(tree as never);
  return tree;
};
const cells = (t: Node): Node[] => (t.children ?? []).flatMap((c) => (c.tagName === 'td' || c.tagName === 'th' ? [c] : cells(c)));

describe('rehypeTableScroll', () => {
  it('wraps a table in a focusable, labelled scroll region', () => {
    const tree = run([el('h2', [text('What a leak costs')]), table(['A'], [['b']])]);
    const wrap = tree.children![1];
    expect(wrap.tagName).toBe('div');
    expect(wrap.properties).toMatchObject({ className: ['table-scroll'], tabIndex: 0, role: 'region', ariaLabel: 'What a leak costs' });
    expect(wrap.children![0].tagName).toBe('table');
  });

  it('labels the region with the caption first, then the nearest heading, then "Table"', () => {
    expect(run([el('h2', [text('Heading')]), table(['A'], [['b']], 'The caption')]).children![1].properties!.ariaLabel).toBe('The caption');
    expect(run([el('h2', [text('Old')]), el('p', [text('x')]), el('h3', [text('Newer')]), el('p', [text('y')]), table(['A'], [['b']])]).children![4].properties!.ariaLabel).toBe('Newer');
    expect(run([table(['A'], [['b']])]).children![0].properties!.ariaLabel).toBe('Table');
  });

  it('finds tables nested in other elements', () => {
    const tree = run([el('section', [el('h2', [text('Inside')]), table(['A'], [['b']])])]);
    expect(tree.children![0].children![1].properties!.className).toEqual(['table-scroll']);
  });

  it('gives every cell in a column a minimum width from its longest text, capped at 20ch', () => {
    const tree = run([table(['C1', 'Notes'], [['Amount valid?', 'short'], ['Yes', 'A very long sentence that would otherwise squeeze the other columns']])]);
    const all = cells(tree);
    const col = (i: number) => all.filter((_, n) => n % 2 === i).map((c) => c.properties!.style);
    expect(col(0)).toEqual(Array(3).fill('min-width:13ch'));
    expect(col(1)).toEqual(Array(3).fill('min-width:20ch'));
  });

  it('keeps a style the cell already has', () => {
    const t = table(['X'], [['ab']]);
    cells(t)[1].properties!.style = 'text-align:right';
    const tree = run([t]);
    expect(cells(tree)[1].properties!.style).toBe('text-align:right;min-width:2ch');
  });
});
