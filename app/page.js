import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import { CATEGORY_SLUGS } from "./lib/categories";

async function getProducts() {
  const res = await fetch("https://dummyjson.com/products?limit=0");

  // res.ok is false when the server answers with an error (like 404 or 500).
  // Throwing an error here makes Next.js show app/error.js instead.
  if (!res.ok) {
    throw new Error("Failed to load products");
  }

  const data = await res.json();
  // Keep only the fashion categories listed in app/lib/categories.js
  return data.products.filter((product) => CATEGORY_SLUGS.includes(product.category));
}

// Three small promises shown under the hero
const PROMISES = [
  { title: "Free shipping", text: "On every order over $100" },
  { title: "30-day returns", text: "Changed your mind? No problem" },
  { title: "Secure checkout", text: "This is a demo, so no card needed" },
];

export default async function Home() {
  const products = await getProducts();

  return (
    <main>
      <Hero products={products} />

      {/* Store promises */}
      <section className="mx-auto mt-16 max-w-7xl px-4 md:px-8">
        <div className="grid border-y border-line sm:grid-cols-3">
          {PROMISES.map((item) => (
            <div key={item.title} className="border-line py-6 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0">
              <p className="eyebrow">{item.title}</p>
              <p className="mt-1 text-sm text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories + search, filters and the product grid */}
      <ProductGrid products={products} />
    </main>
  );
}
