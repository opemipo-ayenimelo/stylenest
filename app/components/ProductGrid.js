"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import { CATEGORIES, categoryLabel } from "../lib/categories";

export default function ProductGrid({ products }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  // .sort() changes the array it's called on, so we copy it first with [...]
  // The compare function returns a negative number if a should come before b.
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return 0; // "featured": keep the original order
  });

  // Reset the search box, category and sort back to the start
  function clearFilters() {
    setSearch("");
    setCategory("all");
    setSort("featured");
  }

  // Clicking a category tile: filter the grid, then scroll down to it
  function pickCategory(slug) {
    setCategory(slug);
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      {/* ---------- Shop by category ---------- */}
      <section id="categories" className="mx-auto mt-24 max-w-7xl scroll-mt-32 px-4 md:px-8">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-4xl md:text-5xl">Shop by category</h2>
          <p className="eyebrow hidden text-muted sm:block">{CATEGORIES.length} edits</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-6">
          {CATEGORIES.map((cat) => {
            const cover = products.find((p) => p.id === cat.coverId);
            return (
              <button key={cat.slug} onClick={() => pickCategory(cat.slug)} className="group text-left">
                <div className="aspect-[4/5] overflow-hidden bg-stone">
                  {cover && (
                    <img
                      src={cover.thumbnail}
                      alt=""
                      className="h-full w-full object-contain p-4 transition duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <p className="mt-3 text-sm group-hover:underline group-hover:underline-offset-4">{cat.label}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ---------- All products ---------- */}
      <section id="shop" className="mx-auto mt-24 max-w-7xl scroll-mt-32 px-4 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-serif text-4xl md:text-5xl">The collection</h2>
          {/* Search: just a line underneath, no box */}
          <input
            type="search"
            placeholder="Search"
            aria-label="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border-b border-ink bg-transparent py-2 text-sm placeholder:text-muted focus:outline-none md:w-72"
          />
        </div>

        {/* Category filters (text tabs) + sort */}
        <div className="mt-8 flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {["all", ...CATEGORIES.map((c) => c.slug)].map((slug) => (
              <button
                key={slug}
                onClick={() => setCategory(slug)}
                className={`eyebrow pb-1 ${
                  category === slug ? "border-b border-ink" : "text-muted hover:text-ink"
                }`}
              >
                {slug === "all" ? "All" : categoryLabel(slug)}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-6 md:justify-end">
            <p className="eyebrow text-muted">{sortedProducts.length} items</p>
            <label className="eyebrow flex items-center gap-2 text-muted">
              Sort
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="cursor-pointer bg-transparent text-ink focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>
        </div>

        {/* If nothing matches, show a message instead of an empty grid */}
        {sortedProducts.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-3xl">No products found</p>
            <p className="mt-2 text-muted">Try a different search or category.</p>
            <button
              onClick={clearFilters}
              className="mt-6 text-sm underline underline-offset-4 hover:text-muted"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
