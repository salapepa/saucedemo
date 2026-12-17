export type Product = { name: string; price: number };

export const products = {
  backpack: { name: "Sauce Labs Backpack", price: 29.99 },
  bikeLight: { name: "Sauce Labs Bike Light", price: 9.99 },
  fleeceJacket: { name: "Sauce Labs Fleece Jacket", price: 49.99 },
  onesie: { name: "Sauce Labs Onesie", price: 7.99 },
} satisfies Record<string, Product>;

const TAX_PERCENT = 8;

/** Expected order amounts. Calculated in cents to avoid floating-point errors. */
export function orderTotals(items: Product[]) {
  const subtotal = items.reduce((sum, item) => sum + Math.round(item.price * 100), 0);
  const tax = Math.round((subtotal * TAX_PERCENT) / 100);
  const format = (cents: number) => `$${(cents / 100).toFixed(2)}`;
  return { subtotal: format(subtotal), tax: format(tax), total: format(subtotal + tax) };
}
