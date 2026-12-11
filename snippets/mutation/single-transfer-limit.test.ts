// The two tests the requirement asks for (REQ-TL-6): one at the limit, one a cent over.
// With these in place, the mutant that turns `<` into `<=` (or back) can no longer survive.
import { describe, expect, it } from 'vitest';
import { checkSingleTransfer } from './single-transfer-limit.js';

const eur = (amount: number) => Math.round(amount * 100);

describe('RISK-TL-SINGLE-MAX · REQ-TL-6: single transfer maximum', () => {
  it('allows exactly €2,000.00', () => {
    expect(checkSingleTransfer(eur(2000)).allowed).toBe(true);
  });

  it('rejects €2,000.01', () => {
    expect(checkSingleTransfer(eur(2000.01)).allowed).toBe(false);
  });
});
