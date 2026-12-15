import { expect, it } from 'vitest';
import { shippingFee } from './shipping.js';

it('charges shipping for €10', () => {
  expect(shippingFee(1000)).toBe(499);
});

it('charges shipping for €20', () => {
  expect(shippingFee(2000)).toBe(499);
});

it('charges shipping for €30', () => {
  expect(shippingFee(3000)).toBe(499);
});

it('ships €100 free', () => {
  expect(shippingFee(10000)).toBe(0);
});
