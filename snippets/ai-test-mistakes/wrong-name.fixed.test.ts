import { expect, it } from 'vitest';
import { shippingFee } from './shipping.js';

it('SHIP-3: rejects an order total of zero', () => {
  expect(() => shippingFee(0)).toThrow(RangeError);
});

it('SHIP-3: rejects a negative order total', () => {
  expect(() => shippingFee(-1)).toThrow(RangeError);
});
