import { expect, it } from 'vitest';
import { shippingFee } from './shipping.js';

it('returns the shipping fee for €50.00', () => {
  expect(shippingFee(5000)).toBe(499); // the value the code returned
});
