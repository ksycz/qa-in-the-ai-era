import { shippingFee } from './shipping.js';

export function amountToPay(totalCents: number): number {
  return totalCents + shippingFee(totalCents);
}
