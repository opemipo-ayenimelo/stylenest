import Link from "next/link";
import { notFound } from "next/navigation";
import { isOnSale, getOriginalPrice, formatPrice } from "../../lib/price";
import ImageGallery from "../../components/ImageGallery";
import Stars from "../../components/Stars";
import Reviews from "../../components/Reviews";
import ProductCard from "../../components/ProductCard";
import AddToCartButton from "../../components/AddToCartButton";

async function getProduct(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`);

  // A wrong id (like /products/99999) gives a 404: show the "not found" page
  if (res.status === 404) {
    notFound();
  }
  // Any other problem: throw, so Next.js shows app/error.js
  if (!res.ok) {
    throw new Error("Failed to load product");
  }

  return res.json();
}

// Up to 4 other products from the same category
async function getRelatedProducts(category, currentId) {
  const res = await fetch(`https://dummyjson.com/products/category/${category}`);

  // If this fails, just show no suggestions instead of breaking the whole page
  if (!res.ok) return [];

  const data = await res.json();
  return data.products
    .filter((p) => p.id !== currentId) // don't suggest the product we're looking at
    .slice(0, 4); // keep only the first 4
}

// Shows a coloured message depending on how many are left
function StockMessage({ stock }) {
  if (stock === 0) {
    return <p className="mt-3 font-semibold text-red-500">Out of stock</p>;
  }
  if (stock < 10) {
    return <p className="mt-3 font-semibold text-orange-400">Only {stock} left!</p>;
  }
  return <p className="mt-3 font-semibold text-green-500">In stock</p>;
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  const related = await getRelatedProducts(product.category, product.id);

  return (
    <main className="mx-auto max-w-4xl p-4 md:p-8">
      <Link href="/" className="text-sm text-gray-400 hover:text-white">
        ← Back to store
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {/* Some products may have no images array, so fall back to the thumbnail */}
        <ImageGallery
          images={product.images?.length ? product.images : [product.thumbnail]}
          title={product.title}
        />

        <div>
          <p className="text-sm uppercase text-gray-400">{product.category}</p>
          <h1 className="mt-1 text-3xl font-bold">{product.title}</h1>
          {/* Price, plus the old price and discount if it's on sale */}
          <div className="mt-2 flex items-center gap-3">
            <p className="text-2xl">{formatPrice(product.price)}</p>
            {isOnSale(product) && (
              <>
                <p className="text-lg text-gray-500 line-through">
                  {formatPrice(getOriginalPrice(product))}
                </p>
                <span className="rounded-full bg-pink-600 px-2 py-0.5 text-xs font-bold text-white">
                  -{Math.round(product.discountPercentage)}%
                </span>
              </>
            )}
          </div>
          <StockMessage stock={product.stock} />
          <AddToCartButton product={product} />
          <p className="mt-6 text-gray-300">{product.description}</p>
          <p className="mt-4 text-sm text-gray-400">
            <Stars rating={product.rating} /> {product.rating} / 5
          </p>
        </div>
      </div>

      {/* Some products may have no reviews, so default to an empty list */}
      <Reviews reviews={product.reviews ?? []} />

      {/* "You might also like": reuses the same ProductCard as the shop grid */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">You might also like</h2>
          <div className="mt-4 grid grid-cols-2 gap-6 md:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}