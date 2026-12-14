import { getCollection, type CollectionEntry } from 'astro:content';
import { isVisible, assertLinksResolve, type LinkRef } from './links';
import { pairProblems } from './pairs';
import { SECTIONS, LAYERS, GUIDE_FORMATS } from '../content/schemas';

export const SECTION_LABEL: Record<(typeof SECTIONS)[number], string> = {
  'ai-assisted': 'AI-assisted testing',
  agents: 'Testing agents',
  'quality-gates': 'Quality gates',
  foundations: 'Foundations',
  techniques: 'Test techniques',
  leading: 'Leading quality',
  audits: 'Audits',
  theory: 'Test theory',
};
export const FORMAT_LABEL: Record<(typeof GUIDE_FORMATS)[number], string> = { concept: 'Concept', 'how-to': 'How-to' };
export const LAYER_LABEL: Record<(typeof LAYERS)[number], string> = {
  unit: 'Unit',
  service: 'Service',
  system: 'System',
  across: 'Across layers',
  production: 'Production',
  meta: 'Meta',
};

export async function getGuides(): Promise<CollectionEntry<'guides'>[]> {
  return (await getCollection('guides', (e) => isVisible(e.data))).sort((a, b) => a.data.order - b.data.order);
}
export async function getTestTypes(): Promise<CollectionEntry<'testTypes'>[]> {
  return (await getCollection('testTypes', (e) => isVisible(e.data))).sort((a, b) => a.data.title.localeCompare(b.data.title));
}

let integrity: Promise<void> | undefined;
/** Fails the build when a radar id, lab id or radar page link points nowhere. Runs once per build. */
export function assertContentIntegrity(): Promise<void> {
  integrity ??= (async () => {
    // Links are checked against every entry, drafts included: a link to a draft is not broken,
    // it is hidden until the draft is published (see visiblePages()).
    const [guides, types, labs, radar] = await Promise.all([
      getCollection('guides'), getCollection('testTypes'), getCollection('labs'), getCollection('radar'),
    ]);
    const known = new Set<string>([
      ...guides.map((g) => `guides/${g.id}`),
      ...types.map((t) => `test-types/${t.id}`),
      ...labs.map((l) => `lab:${l.id}`),
      ...radar.map((r) => `radar:${r.id}`),
    ]);
    const refs: LinkRef[] = [];
    for (const g of guides) for (const l of g.data.labs) refs.push({ from: `guides/${g.id}`, to: `lab:${l.lab}` });
    for (const t of types) {
      for (const l of t.data.labs) refs.push({ from: `test-types/${t.id}`, to: `lab:${l.lab}` });
      for (const tool of [t.data.tools.primary, ...t.data.tools.alternatives]) {
        if (tool.radar) refs.push({ from: `test-types/${t.id}`, to: `radar:${tool.radar}` });
      }
    }
    for (const r of radar) for (const p of r.data.pages) refs.push({ from: `radar:${r.id}`, to: p });
    assertLinksResolve(refs, known);
    const pairs = pairProblems(guides.map((g) => ({ id: g.id, format: g.data.format, pair: g.data.pair })));
    if (pairs.length) throw new Error(`Guide pairs that don't match:\n${pairs.map((p) => `  ${p}`).join('\n')}`);
  })();
  return integrity;
}

/** Page slugs ("guides/x", "test-types/y") that are built in this build. */
export async function visiblePages(): Promise<Set<string>> {
  const [g, t] = await Promise.all([getGuides(), getTestTypes()]);
  return new Set([...g.map((e) => `guides/${e.id}`), ...t.map((e) => `test-types/${e.id}`)]);
}

/** The other half of a split topic, if it is built in this build: a draft pair stays hidden in production. */
export async function getPair(entry: CollectionEntry<'guides'>): Promise<CollectionEntry<'guides'> | undefined> {
  if (!entry.data.pair) return undefined;
  return (await getGuides()).find((g) => g.id === entry.data.pair);
}
