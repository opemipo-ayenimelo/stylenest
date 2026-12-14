"use client";

import { useState } from "react";
import Link from "next/link";

export default function ProductGrid({ products }) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("featured");
    const categories = ["all", ...new Set(products.map((product) => product.category))];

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

    // Reset the search box and category back to the start
    function clearFilters() {
        setSearch("");
        setCategory("all");
        setSort("featured");
    }

    return (
        <div>
            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="mt-6 w-full rounded-lg border border-gray-700 bg-transparent p-3"
            />
            <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`rounded-full border px-4 py-1 text-sm capitalize ${category === cat ? "bg-white text-black" : "border-gray-700"
                            }`}
                    >
                        {cat.replace("-", " ")}
                    </button>
                ))}
            </div>

            {/* Sort dropdown */}
            <div className="mt-4 flex items-center justify-between text-sm">
                <p className="text-gray-400">{sortedProducts.length} products</p>
                <label className="flex items-center gap-2 text-gray-400">
                    Sort by
                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        className="rounded-lg border border-gray-700 bg-black p-2 text-white"
                    >
                        <option value="featured">Featured</option>
                        <option value="price-low">Price: low to high</option>
                        <option value="price-high">Price: high to low</option>
                        <option value="rating">Top rated</option>
                    </select>
                </label>
            </div>

            {/* If nothing matches, show a message instead of an empty grid */}
            {sortedProducts.length === 0 ? (
                <div className="mt-12 text-center">
                    <p className="text-lg font-semibold">No products found</p>
                    <p className="mt-1 text-gray-400">
                        Try a different search or category.
                    </p>
                    <button
                        onClick={clearFilters}
                        className="mt-4 rounded-full bg-white px-5 py-2 text-sm text-black"
                    >
                        Clear filters
                    </button>
                </div>
            ) : (
                <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
                    {sortedProducts.map((product) => (
                        <Link href={`/products/${product.id}`} key={product.id}>
                            <div className="rounded-lg border border-gray-700 p-4 transition hover:scale-105 hover:border-white">
                                <img
                                    src={product.thumbnail}
                                    alt={product.title}
                                    className="aspect-square w-full rounded object-cover"
                                />
                                <h2 className="mt-3 font-semibold">{product.title}</h2>
                                <p className="text-gray-400">${product.price}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}