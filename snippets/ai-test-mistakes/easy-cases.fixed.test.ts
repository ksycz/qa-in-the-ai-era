import { expect, it } from 'vitest';
import { shippingFee } from './shipping.js';

it.each([
  { rule: 'SHIP-2', total: 4999, fee: 499 },
  { rule: 'SHIP-1', total: 5000, fee: 0 },
])('$rule: an order of $total cents pays $fee cents', ({ total, fee }) => {
  expect(shippingFee(total)).toBe(fee);
});

it.each([0, -1])('SHIP-3: rejects an order of %i cents', (total) => {
  expect(() => shippingFee(total)).toThrow(RangeError);
});
