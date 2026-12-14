"use client"; // form state, cart and navigation all happen in the browser

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../lib/price";

export default function CheckoutPage() {
  const { items, loaded, cartTotal, clearCart } = useCart();
  const router = useRouter(); // lets us change page from code
  const [placed, setPlaced] = useState(false);

  // One state object for the whole form
  const [form, setForm] = useState({ name: "", email: "", address: "" });

  // One change handler for every input: uses the input's "name" to know which field to update
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page (the default form behaviour)

    // A fake order number like SN-482913 (no real payment happens)
    const orderNumber = "SN-" + Math.floor(100000 + Math.random() * 900000);

    setPlaced(true);
    clearCart();
    router.push(`/checkout/success?order=${orderNumber}`);
  }

  // While the saved cart loads, or while we move to the thank-you page
  if (!loaded || placed) {
    return <main className="mx-auto max-w-4xl p-4 md:p-8 text-gray-400">Loading...</main>;
  }

  // Nothing to check out
  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-4xl p-4 md:p-8 text-center">
        <h1 className="mt-12 text-3xl font-bold">Your cart is empty</h1>
        <Link href="/" className="mt-6 inline-block rounded-full bg-white px-6 py-2 text-black">
          Start shopping
        </Link>
      </main>
    );
  }

  const inputClass = "mt-1 w-full rounded-lg border border-gray-700 bg-transparent p-3";

  return (
    <main className="mx-auto max-w-5xl p-4 md:p-8">
      <h1 className="text-3xl font-bold">Checkout</h1>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        {/* Left: the form. "required" and type="email" make the browser check the inputs for us. */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            Full name
            <input name="name" value={form.name} onChange={handleChange} required className={inputClass} />
          </label>
          <label className="block">
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} required className={inputClass} />
          </label>
          <label className="block">
            Delivery address
            <textarea name="address" value={form.address} onChange={handleChange} required rows={3} className={inputClass} />
          </label>

          <p className="text-sm text-gray-400">
            This is a demo store: no payment is taken and nothing is shipped.
          </p>
          <button type="submit" className="w-full rounded-full bg-white py-3 font-semibold text-black hover:bg-gray-200">
            Place order
          </button>
        </form>

        {/* Right: order summary */}
        <section className="h-fit rounded-lg border border-gray-800 p-6">
          <h2 className="text-xl font-bold">Order summary</h2>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4 text-sm">
                <span>
                  {item.title} <span className="text-gray-400">× {item.quantity}</span>
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-gray-800 pt-4 text-lg font-bold">
            <span>Total</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
        </section>
      </div>
    </main>
  );
}
