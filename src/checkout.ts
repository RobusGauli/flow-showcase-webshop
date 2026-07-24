// demo shop checkout
export const UNIT_PRICE = 5.0;

export function checkoutTotal(quantity: number): number {
  // BUG: total ignores quantity
  return UNIT_PRICE;
}
