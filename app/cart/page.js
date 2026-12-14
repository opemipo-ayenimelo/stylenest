"use client"; // reads and changes the cart

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../lib/price";
import OrderSummary from "../components/OrderSummary";

export default function CartPage() {
  const { items, loaded, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  // Wait until the saved cart is read from localStorage (avoids a flash of "empty bag")
  if (!loaded) {
    return <main className="mx-auto max-w-7xl px-4 py-16 text-muted md:px-8">Loading your bag...</main>;
  }

  // Empty bag: show a friendly message instead of an empty list
  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-24 text-center md:px-8">
        <h1 className="font-serif text-5xl">Your bag is empty</h1>
        <p className="mt-3 text-muted">Find something you love in the collection.</p>
        <Link href="/#shop" className="mt-8 inline-block bg-ink px-8 py-4 text-sm text-paper hover:bg-ink/80">
          Start shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pt-10 md:px-8">
      <h1 className="font-serif text-5xl">
        Your bag <span className="text-muted">({cartCount})</span>
      </h1>

      <div className="mt-10 grid gap-10 md:grid-cols-12">
        {/* Left: the items */}
        <ul className="divide-y divide-line border-y border-line md:col-span-8">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 py-6 sm:gap-6">
              <Link href={`/products/${item.id}`} className="h-32 w-24 shrink-0 bg-stone sm:h-40 sm:w-32">
                <img src={item.thumbnail} alt={item.title} className="h-full w-full object-contain p-3" />
              </Link>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-4">
                  <div>
                    <Link href={`/products/${item.id}`} className="hover:underline hover:underline-offset-4">
                      {item.title}
                    </Link>
                    <p className="mt-1 text-sm text-muted">{formatPrice(item.price)} each</p>
                  </div>
                  {/* Line total = price × quantity */}
                  <p>{formatPrice(item.price * item.quantity)}</p>
                </div>

                <div className="flex items-center justify-between">
                  {/* Quantity: − number + */}
                  <div className="flex items-center border border-line">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label={`Decrease quantity of ${item.title}`}
                      className="h-9 w-9 disabled:opacity-30"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}
                      aria-label={`Increase quantity of ${item.title}`}
                      className="h-9 w-9 disabled:opacity-30"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-muted underline underline-offset-4 hover:text-ink"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Right: summary + checkout button (sticky on desktop) */}
        <div className="md:sticky md:top-32 md:col-span-4 md:self-start">
          <OrderSummary subtotal={cartTotal}>
            <Link
              href="/checkout"
              className="mt-6 block bg-ink py-4 text-center text-sm text-paper hover:bg-ink/80"
            >
              Checkout
            </Link>
            <Link href="/#shop" className="mt-4 block text-center text-sm underline underline-offset-4 hover:text-muted">
              Continue shopping
            </Link>
          </OrderSummary>
        </div>
      </div>
    </main>
  );
}
