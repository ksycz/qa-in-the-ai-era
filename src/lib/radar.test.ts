import { describe, it, expect } from 'vitest';
import { groupRadar, dotPosition } from './radar';

const e = (id: string, ring: string, area: string) => ({ id, name: id, ring, area }) as never;

describe('groupRadar', () => {
  it('orders rings adopt → hold and entries alphabetically', () => {
    const g = groupRadar([e('zod', 'trial', 'e2e'), e('vitest', 'adopt', 'unit-integration'), e('ava', 'adopt', 'unit-integration')]);
    expect(Object.keys(g)).toEqual(['adopt', 'trial', 'assess', 'hold']);
    expect(g.adopt['unit-integration']?.map((x: { id: string }) => x.id)).toEqual(['ava', 'vitest']);
    expect(g.hold).toEqual({});
  });
});

describe('dotPosition', () => {
  it('places adopt closer to the centre than hold', () => {
    const a = dotPosition('adopt', 0, 0, 1);
    const h = dotPosition('hold', 0, 0, 1);
    expect(Math.hypot(a.x - 200, a.y - 200)).toBeLessThan(Math.hypot(h.x - 200, h.y - 200));
  });
  it('is deterministic', () => {
    expect(dotPosition('trial', 3, 1, 2)).toEqual(dotPosition('trial', 3, 1, 2));
  });
});
