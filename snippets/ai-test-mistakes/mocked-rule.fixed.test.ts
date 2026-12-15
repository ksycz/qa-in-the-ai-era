import { expect, it } from 'vitest';
import { amountToPay } from './checkout.js';

it('SHIP-1: adds no shipping to an order of €50.00', () => {
  expect(amountToPay(5000)).toBe(5000);
});
