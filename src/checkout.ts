// demo shop checkout
export const UNIT_PRICE = 5.0;

export function checkoutTotal(quantity: number): number {
  return UNIT_PRICE * quantity;
}
