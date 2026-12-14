"use client"; // reads and changes the cart

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../lib/price";

export default function CartPage() {
  const { items, loaded, updateQuantity, removeFromCart, cartTotal } = useCart();

  // Wait until the saved cart is read from localStorage (avoids a flash of "empty cart")
  if (!loaded) {
    return <main className="mx-auto max-w-4xl p-8 text-gray-400">Loading your cart...</main>;
  }

  // Empty cart: show a friendly message instead of an empty table
  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-4xl p-8 text-center">
        <h1 className="mt-12 text-3xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-gray-400">Find something you love in the shop.</p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-white px-6 py-2 text-black"
        >
          Start shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-bold">Your cart</h1>

      <ul className="mt-6 divide-y divide-gray-800 border-y border-gray-800">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-4 py-4">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="h-20 w-20 rounded object-cover"
            />

            <div className="flex-1">
              <Link href={`/products/${item.id}`} className="font-semibold hover:underline">
                {item.title}
              </Link>
              <p className="text-sm text-gray-400">{formatPrice(item.price)} each</p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="mt-1 text-sm text-red-400 hover:underline"
              >
                Remove
              </button>
            </div>

            {/* Quantity: - number + */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
                aria-label={`Decrease quantity of ${item.title}`}
                className="h-8 w-8 rounded-full border border-gray-700 disabled:opacity-30"
              >
                −
              </button>
              <span className="w-6 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                disabled={item.quantity >= item.stock}
                aria-label={`Increase quantity of ${item.title}`}
                className="h-8 w-8 rounded-full border border-gray-700 disabled:opacity-30"
              >
                +
              </button>
            </div>

            {/* Line total = price × quantity */}
            <p className="w-24 text-right font-semibold">
              {formatPrice(item.price * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col items-end gap-4">
        <p className="text-xl">
          Total: <span className="font-bold">{formatPrice(cartTotal)}</span>
        </p>
        <div className="flex gap-3">
          <Link href="/" className="rounded-full border border-gray-700 px-6 py-2">
            Keep shopping
          </Link>
          <Link
            href="/checkout"
            className="rounded-full bg-white px-6 py-2 font-semibold text-black"
          >
            Go to checkout
          </Link>
        </div>
      </div>
    </main>
  );
}
