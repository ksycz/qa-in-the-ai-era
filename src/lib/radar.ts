import { RINGS, AREAS, type RadarEntry } from '../content/schemas';

export type Ring = (typeof RINGS)[number];
export type Area = (typeof AREAS)[number];

export const RING_LABEL: Record<Ring, string> = { adopt: 'Adopt', trial: 'Trial', assess: 'Assess', hold: 'Hold' };
export const AREA_LABEL: Record<Area, string> = {
  'unit-integration': 'Unit & integration',
  e2e: 'End-to-end',
  mutation: 'Mutation',
  property: 'Property-based',
  contract: 'Contract',
  performance: 'Performance',
  accessibility: 'Accessibility',
  security: 'Security',
  'ai-agents': 'AI & agents',
  evals: 'Evals',
  'static-analysis': 'Static analysis',
};

export function groupRadar<T extends Pick<RadarEntry, 'id' | 'ring' | 'area'>>(entries: T[]): Record<Ring, Partial<Record<Area, T[]>>> {
  const out = Object.fromEntries(RINGS.map((r) => [r, {}])) as Record<Ring, Partial<Record<Area, T[]>>>;
  for (const e of [...entries].sort((a, b) => a.id.localeCompare(b.id))) {
    (out[e.ring][e.area] ??= []).push(e);
  }
  return out;
}

export const RADAR_SIZE = 400;
const C = RADAR_SIZE / 2;
const RING_R = [0, 70, 120, 160, 195]; // inner/outer radius per ring index

/** SVG position of the i-th of n entries in an area sector of a ring. */
export function dotPosition(ring: Ring, areaIndex: number, i: number, n: number): { x: number; y: number } {
  const r0 = RING_R[RINGS.indexOf(ring)];
  const r1 = RING_R[RINGS.indexOf(ring) + 1];
  const sector = (2 * Math.PI) / AREAS.length;
  const angle = -Math.PI / 2 + sector * areaIndex + (sector * (i + 1)) / (n + 1);
  const radius = r0 + (r1 - r0) * (0.35 + 0.3 * ((i % 2) as number));
  return { x: Math.round((C + radius * Math.cos(angle)) * 10) / 10, y: Math.round((C + radius * Math.sin(angle)) * 10) / 10 };
}

export { RINGS, AREAS };
