export class Basket {
  private prices: number[] = [];
  add(priceCents: number): void {
    this.prices.push(priceCents);
  }
  totalCents(): number {
    return this.prices.reduce((sum, price) => sum + price, 0);
  }
}
