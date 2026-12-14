"use client"; // uses the cart (state) and a click handler

import { useCart } from "../context/CartContext";

// The product page is a server component, so the button lives in its own client component
export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();
  const outOfStock = product.stock === 0;

  return (
    <button
      onClick={() => addToCart(product)}
      disabled={outOfStock}
      className="mt-6 w-full rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {outOfStock ? "Out of stock" : "Add to cart"}
    </button>
  );
}
