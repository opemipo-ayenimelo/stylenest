"use client"; // reads the cart and remembers if the mobile menu is open

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu after a link is clicked
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="border-b border-gray-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link href="/" className="text-xl font-bold" onClick={closeMenu}>
          StyleNest
        </Link>

        {/* Desktop links: hidden on small screens, shown from "md" (768px) and up */}
        <div className="hidden gap-6 text-sm text-gray-400 md:flex">
          <Link href="/" className="hover:text-white">
            Shop
          </Link>
          <a
            href="https://github.com/opemipo-ayenimelo/stylenest"
            target="_blank"
            className="hover:text-white"
          >
            GitHub
          </a>
          {/* The number updates by itself whenever the cart changes */}
          <Link href="/cart" className="font-semibold text-white hover:text-pink-400">
            Cart ({cartCount})
          </Link>
        </div>

        {/* Mobile: cart link + hamburger button, hidden from "md" and up */}
        <div className="flex items-center gap-4 md:hidden">
          <Link href="/cart" className="text-sm font-semibold" onClick={closeMenu}>
            Cart ({cartCount})
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)} // flip between open and closed
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="text-2xl leading-none"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* The dropdown menu, only on mobile and only when open */}
      {menuOpen && (
        <div className="flex flex-col border-t border-gray-800 px-4 pb-4 text-gray-300 md:hidden">
          <Link href="/" className="py-3 hover:text-white" onClick={closeMenu}>
            Shop
          </Link>
          <Link href="/cart" className="py-3 hover:text-white" onClick={closeMenu}>
            Cart ({cartCount})
          </Link>
          <a
            href="https://github.com/opemipo-ayenimelo/stylenest"
            target="_blank"
            className="py-3 hover:text-white"
          >
            GitHub
          </a>
        </div>
      )}
    </nav>
  );
}
