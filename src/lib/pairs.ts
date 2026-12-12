import type { GUIDE_FORMATS } from '../content/schemas';

export interface PairedGuide { id: string; format?: (typeof GUIDE_FORMATS)[number]; pair?: string; }

/** Every way a concept page and its how-to fail to name each other: a missing page, a one-way pair, or two of one format. */
export function pairProblems(guides: PairedGuide[]): string[] {
  const byId = new Map(guides.map((g) => [g.id, g]));
  const problems: string[] = [];
  for (const g of guides) {
    if (!g.pair) continue;
    const other = byId.get(g.pair);
    if (!other) problems.push(`guides/${g.id}: pair "${g.pair}" is not a guide`);
    else if (other.pair !== g.id) problems.push(`guides/${g.id}: pair "${g.pair}" does not point back`);
    else if (other.format === g.format) problems.push(`guides/${g.id}: pair "${g.pair}" is also a ${g.format} page`);
  }
  return problems;
}
