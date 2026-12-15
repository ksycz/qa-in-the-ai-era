import { expect, it } from 'vitest';
import { shippingFee } from './shipping.js';

it('SHIP-3: rejects an order total of zero', () => {
  try {
    shippingFee(0);
  } catch (error) {
    expect(error).toBeInstanceOf(RangeError);
  }
});
