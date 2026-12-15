// SHIP-1: an order of €50.00 or more ships free.
// SHIP-2: a smaller order pays €4.99.
// SHIP-3: an order total of €0.00 or less is rejected.
export function shippingFee(totalCents: number): number {
  if (totalCents <= 0) throw new RangeError('The order total must be more than zero');
  return totalCents >= 5000 ? 0 : 499;
}
