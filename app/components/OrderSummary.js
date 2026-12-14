import { formatPrice, getShipping, FREE_SHIPPING_MIN } from "../lib/price";

// Subtotal, shipping and total. Used on the bag page and the checkout page.
// "children" lets each page add its own button underneath.
export default function OrderSummary({ subtotal, children }) {
  const shipping = getShipping(subtotal);
  const total = subtotal + shipping;
  const missing = FREE_SHIPPING_MIN - subtotal; // how much more for free shipping
  // Progress towards free shipping, as a percentage (never more than 100)
  const progress = Math.min((subtotal / FREE_SHIPPING_MIN) * 100, 100);

  return (
    <div className="bg-stone p-6 md:p-8">
      <h2 className="eyebrow">Order summary</h2>

      {/* Free shipping progress bar */}
      <p className="mt-6 text-sm">
        {missing > 0
          ? `You're ${formatPrice(missing)} away from free shipping`
          : "You've unlocked free shipping"}
      </p>
      <div className="mt-2 h-1 bg-line">
        <div className="h-1 bg-ink transition-all" style={{ width: `${progress}%` }} />
      </div>

      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Shipping</dt>
          <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-4 text-base">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      {children}
    </div>
  );
}
