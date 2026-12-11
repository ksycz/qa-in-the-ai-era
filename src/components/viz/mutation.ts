export type Cell = 'k' | 's';
export type GateState = 'pass' | 'fail' | 'none';

export interface MutationScore {
  total: number;
  score: number | null;
  label: string;
}

export function mutationScore(killed: number, survived: number): MutationScore {
  if (killed < 0 || survived < 0 || !Number.isInteger(killed) || !Number.isInteger(survived)) {
    throw new Error(`mutant counts must be non-negative integers, got ${killed} killed, ${survived} survived`);
  }
  const total = killed + survived;
  if (total === 0) return { total, score: null, label: 'no mutants' };
  const score = Math.round((killed / total) * 10000) / 100;
  return { total, score, label: `${score}%` };
}

export function gateState(score: number | null, threshold: number): GateState {
  if (score === null) return 'none';
  return score >= threshold ? 'pass' : 'fail';
}

/** Cell order for the grid: an explicit order, or survivors spread evenly among killed mutants. */
export function cellOrder(killed: number, survived: number, order?: Cell[]): Cell[] {
  if (order) {
    const k = order.filter((c) => c === 'k').length;
    const s = order.length - k;
    if (k !== killed || s !== survived) {
      throw new Error(`order has ${k} killed, ${s} survived but props say ${killed} killed, ${survived} survived`);
    }
    return order;
  }
  const total = killed + survived;
  const cells: Cell[] = Array.from({ length: total }, () => 'k');
  for (let i = 0; i < survived; i++) {
    const idx = Math.floor(((i + 0.5) * total) / survived);
    cells[Math.min(idx, total - 1)] = 's';
  }
  return cells;
}
