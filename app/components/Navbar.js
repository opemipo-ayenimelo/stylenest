"use client"; // reads the cart and remembers if the mobile menu is open

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";

const links = [
  { href: "/#shop", label: "Shop" },
  { href: "/#categories", label: "Categories" },
];

export default function Navbar() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu after a link is clicked
  const closeMenu = () => setMenuOpen(false);

  return (
    // "sticky top-0" keeps the header visible while you scroll
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur">
      {/* Thin announcement bar */}
      <p className="eyebrow bg-ink py-2 text-center text-paper">
        Free shipping on orders over $100
      </p>

      <nav className="border-b border-line">
        {/* 3 columns: links | logo | cart. The logo stays in the middle. */}
        <div className="mx-auto grid max-w-7xl grid-cols-3 items-center px-4 py-4 md:px-8">
          {/* Left: desktop links, or the menu button on mobile */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setMenuOpen(!menuOpen)} // flip between open and closed
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="eyebrow md:hidden"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
            {links.map((link) => (
              <Link key={link.label} href={link.href} className="eyebrow hidden hover:text-muted md:block">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Middle: logo in the serif font */}
          <Link href="/" onClick={closeMenu} className="text-center font-serif text-3xl tracking-tight">
            StyleNest
          </Link>

          {/* Right: GitHub (desktop only) + cart */}
          <div className="flex items-center justify-end gap-8">
            <a
              href="https://github.com/opemipo-ayenimelo/stylenest"
              target="_blank"
              className="eyebrow hidden hover:text-muted md:block"
            >
              GitHub
            </a>
            {/* The number updates by itself whenever the cart changes */}
            <Link href="/cart" onClick={closeMenu} className="eyebrow hover:text-muted">
              Bag ({cartCount})
            </Link>
          </div>
        </div>

        {/* The dropdown menu, only on mobile and only when open */}
        {menuOpen && (
          <div className="flex flex-col border-t border-line px-4 py-2 md:hidden">
            {links.map((link) => (
              <Link key={link.label} href={link.href} onClick={closeMenu} className="py-3 font-serif text-2xl">
                {link.label}
              </Link>
            ))}
            <Link href="/cart" onClick={closeMenu} className="py-3 font-serif text-2xl">
              Bag ({cartCount})
            </Link>
            <a
              href="https://github.com/opemipo-ayenimelo/stylenest"
              target="_blank"
              className="py-3 font-serif text-2xl"
            >
              GitHub
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
