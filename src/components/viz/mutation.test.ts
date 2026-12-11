import { describe, it, expect } from 'vitest';
import { mutationScore, gateState, cellOrder } from './mutation';

describe('mutationScore', () => {
  it('scores the demo PR at 75%', () => {
    expect(mutationScore(9, 3)).toEqual({ total: 12, score: 75, label: '75%' });
  });
  it('rounds to two decimals', () => {
    expect(mutationScore(47, 2).score).toBe(95.92);
    expect(mutationScore(47, 2).label).toBe('95.92%');
  });
  it('reports no mutants instead of NaN', () => {
    expect(mutationScore(0, 0)).toEqual({ total: 0, score: null, label: 'no mutants' });
  });
  it('rejects negative counts', () => {
    expect(() => mutationScore(-1, 2)).toThrow();
  });
});

describe('gateState', () => {
  it('passes exactly at the threshold', () => expect(gateState(80, 80)).toBe('pass'));
  it('fails just below', () => expect(gateState(79.99, 80)).toBe('fail'));
  it('is none with no mutants', () => expect(gateState(null, 80)).toBe('none'));
});

describe('cellOrder', () => {
  it('spreads survivors evenly when no order is given', () => {
    const cells = cellOrder(9, 3);
    expect(cells).toHaveLength(12);
    expect(cells.filter((c) => c === 's')).toHaveLength(3);
    expect(cells[0]).toBe('k');
  });
  it('uses an explicit order when its counts match', () => {
    expect(cellOrder(1, 1, ['s', 'k'])).toEqual(['s', 'k']);
  });
  it('rejects an explicit order whose counts do not match', () => {
    expect(() => cellOrder(2, 1, ['s', 'k'])).toThrow(/2 killed, 1 survived/);
  });
});
