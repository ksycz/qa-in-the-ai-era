// A rehype plugin, run on every Markdown and MDX page, that keeps tables readable on any screen.
//
// 1. Each <table> is wrapped in <div class="table-scroll" tabindex="0" role="region" aria-label="…">.
//    The CSS lets that box scroll sideways, so a wide table scrolls inside it and never widens the page.
//    tabindex and the label let keyboard users reach and scroll it (axe: scrollable-region-focusable).
//    The label is the table's caption, else the nearest heading before it, else "Table".
// 2. Each cell gets a min-width in ch: the longest text in its column, capped at MAX_CH. A short label
//    column then stays on one or two lines, and a long-text column can't squeeze the others to nothing.
//
// The hast tree is walked by hand, so the plugin needs no dependency.
//
// Astro 7 renders Markdown and MDX with Sätteri, which runs its own hast plugins, not rehype ones
// (rehype would need @astrojs/markdown-remark). So the same transform is exported two ways:
// `rehypeTableScroll` for a unified pipeline and the tests, and `satteriTableScroll`, which
// astro.config adds to Sätteri's plugin list the way Expressive Code does.

const MAX_CH = 20;

type HastNode = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: HastNode[] };

const isEl = (n: HastNode, ...tags: string[]) => n.type === 'element' && tags.includes(n.tagName ?? '');
const textOf = (n: HastNode): string => (n.type === 'text' ? (n.value ?? '') : (n.children ?? []).map(textOf).join(''));
const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

function rows(n: HastNode): HastNode[] {
  return (n.children ?? []).flatMap((c) => (isEl(c, 'tr') ? [c] : isEl(c, 'thead', 'tbody', 'tfoot') ? rows(c) : []));
}

function setColumnWidths(table: HastNode) {
  const grid = rows(table).map((r) => (r.children ?? []).filter((c) => isEl(c, 'td', 'th')));
  const widths: number[] = [];
  for (const cells of grid) cells.forEach((c, i) => (widths[i] = Math.max(widths[i] ?? 0, clean(textOf(c)).length)));
  for (const cells of grid) {
    cells.forEach((c, i) => {
      const ch = Math.min(widths[i], MAX_CH);
      if (ch === 0) return;
      const props = (c.properties ??= {});
      const before = typeof props.style === 'string' && props.style ? `${props.style.replace(/;\s*$/, '')};` : '';
      props.style = `${before}min-width:${ch}ch`;
    });
  }
}

function label(table: HastNode, heading: string | undefined) {
  const caption = (table.children ?? []).find((c) => isEl(c, 'caption'));
  return (caption && clean(textOf(caption))) || heading || 'Table';
}

// Walks the tree in document order; `heading` carries the text of the last heading seen.
const HEADINGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

/** Sets the column widths on `table` and returns it wrapped in its labelled scroll box. */
export function wrapTable(table: HastNode, heading: string | undefined): HastNode {
  setColumnWidths(table);
  return { type: 'element', tagName: 'div', properties: { className: ['table-scroll'], tabIndex: 0, role: 'region', ariaLabel: label(table, heading) }, children: [table] };
}

function walk(parent: HastNode, state: { heading?: string }) {
  const children = parent.children ?? [];
  children.forEach((child, i) => {
    if (isEl(child, ...HEADINGS)) state.heading = clean(textOf(child)) || state.heading;
    if (isEl(child, 'table')) {
      children[i] = wrapTable(child, state.heading);
      return;
    }
    walk(child, state);
  });
}

export function rehypeTableScroll() {
  return (tree: HastNode) => walk(tree, {});
}

type SatteriContext = { parent(n: HastNode): HastNode | undefined; indexOf(n: HastNode): number | undefined };

// Sätteri hands the visitor read-only nodes, so the table is copied before it is changed.
const copy = (n: HastNode): HastNode => ({ ...n, ...(n.properties && { properties: { ...n.properties } }), ...(n.children && { children: n.children.map(copy) }) });

// The nearest heading before `node`: its earlier siblings first, then its ancestors' earlier siblings.
function headingBefore(node: HastNode, ctx: SatteriContext): string | undefined {
  for (let n: HastNode | undefined = node; n; n = ctx.parent(n)) {
    const siblings = ctx.parent(n)?.children ?? [];
    for (let i = (ctx.indexOf(n) ?? 0) - 1; i >= 0; i--) if (isEl(siblings[i], ...HEADINGS)) return clean(textOf(siblings[i])) || undefined;
  }
  return undefined;
}

/** The same transform as a Sätteri hast plugin: each table is replaced by its wrapped copy. */
export const satteriTableScroll = {
  name: 'table-scroll',
  element: { filter: ['table'], visit: (node: HastNode, ctx: SatteriContext) => wrapTable(copy(node), headingBefore(node, ctx)) },
};
