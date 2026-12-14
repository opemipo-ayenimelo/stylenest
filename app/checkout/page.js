"use client"; // form state, cart and navigation all happen in the browser

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../lib/price";
import OrderSummary from "../components/OrderSummary";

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
    return <main className="mx-auto max-w-7xl px-4 py-16 text-muted md:px-8">Loading...</main>;
  }

  // Nothing to check out
  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-24 text-center md:px-8">
        <h1 className="font-serif text-5xl">Your bag is empty</h1>
        <Link href="/#shop" className="mt-8 inline-block bg-ink px-8 py-4 text-sm text-paper hover:bg-ink/80">
          Start shopping
        </Link>
      </main>
    );
  }

  // Inputs are just a line underneath (minimal style)
  const labelClass = "eyebrow block text-muted";
  const inputClass =
    "mt-2 w-full border-b border-line bg-transparent py-2 text-base text-ink focus:border-ink focus:outline-none";

  return (
    <main className="mx-auto max-w-7xl px-4 pt-10 md:px-8">
      <h1 className="font-serif text-5xl">Checkout</h1>

      <div className="mt-10 grid gap-12 md:grid-cols-12">
        {/* Left: the form. "required" and type="email" make the browser check the inputs for us. */}
        <form onSubmit={handleSubmit} className="space-y-8 md:col-span-7">
          <h2 className="font-serif text-2xl">Delivery details</h2>
          <label className={labelClass}>
            Full name
            <input name="name" value={form.name} onChange={handleChange} required autoComplete="name" className={inputClass} />
          </label>
          <label className={labelClass}>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} required autoComplete="email" className={inputClass} />
          </label>
          <label className={labelClass}>
            Delivery address
            <textarea name="address" value={form.address} onChange={handleChange} required rows={3} autoComplete="street-address" className={inputClass} />
          </label>

          <p className="text-sm text-muted">
            This is a demo store: no payment is taken and nothing is shipped.
          </p>
          <button type="submit" className="w-full bg-ink py-4 text-sm text-paper hover:bg-ink/80">
            Place order
          </button>
        </form>

        {/* Right: the items, then the same summary box as the bag page */}
        <div className="md:col-span-5">
          <ul className="mb-6 space-y-4">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-4 text-sm">
                <div className="h-20 w-16 shrink-0 bg-stone">
                  <img src={item.thumbnail} alt="" className="h-full w-full object-contain p-2" />
                </div>
                <div className="flex-1">
                  <p>{item.title}</p>
                  <p className="text-muted">Qty {item.quantity}</p>
                </div>
                <p>{formatPrice(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <OrderSummary subtotal={cartTotal} />
        </div>
      </div>
    </main>
  );
}
