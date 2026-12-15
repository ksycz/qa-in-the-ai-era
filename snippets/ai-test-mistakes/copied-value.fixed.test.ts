import { expect, it } from 'vitest';
import { shippingFee } from './shipping.js';

it('SHIP-1: an order of exactly €50.00 ships free', () => {
  expect(shippingFee(5000)).toBe(0); // the value in the requirement
});
