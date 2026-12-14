// Small helpers for prices, shared by the product grid and the product page.

// Only discounts this big count as a "sale" (otherwise every product has a badge)
export const SALE_THRESHOLD = 15;

// Is this product on sale?
export function isOnSale(product) {
  return product.discountPercentage >= SALE_THRESHOLD;
}

// DummyJSON's `price` is what you pay now.
// Work backwards to find the price before the discount.
// Example: $80 with 20% off → 80 / (1 - 0.20) = $100
export function getOriginalPrice(product) {
  return product.price / (1 - product.discountPercentage / 100);
}

// Turn a number into a money string, e.g. 12.5 → "$12.50"
export function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

// Shipping: free over $100, otherwise a flat fee
export const FREE_SHIPPING_MIN = 100;
export const SHIPPING_COST = 9.99;

export function getShipping(subtotal) {
  return subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_COST;
}
