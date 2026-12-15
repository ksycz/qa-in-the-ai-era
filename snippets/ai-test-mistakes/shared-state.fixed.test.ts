import { expect, it } from 'vitest';
import { Basket } from './basket.js';
import { shippingFee } from './shipping.js';

it('adds an item', () => {
  const basket = new Basket();
  basket.add(2000);
  expect(basket.totalCents()).toBe(2000);
});

it('SHIP-1: a basket of €50.00 ships free', () => {
  const basket = new Basket();
  basket.add(2000);
  basket.add(3000);
  expect(shippingFee(basket.totalCents())).toBe(0);
});
