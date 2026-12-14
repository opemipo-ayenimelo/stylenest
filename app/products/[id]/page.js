import Link from "next/link";
import { notFound } from "next/navigation";
import { isOnSale, getOriginalPrice, formatPrice } from "../../lib/price";
import ImageGallery from "../../components/ImageGallery";
import Stars from "../../components/Stars";
import Reviews from "../../components/Reviews";
import ProductCard from "../../components/ProductCard";
import AddToCartButton from "../../components/AddToCartButton";
import { categoryLabel } from "../../lib/categories";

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

// A small dot + message depending on how many are left
function StockMessage({ stock }) {
  let color = "bg-green-700";
  let text = "In stock";
  if (stock === 0) {
    color = "bg-accent";
    text = "Out of stock";
  } else if (stock < 10) {
    color = "bg-amber-600";
    text = `Only ${stock} left`;
  }
  return (
    <p className="mt-6 flex items-center gap-2 text-sm">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      {text}
    </p>
  );
}

// A fold-out section. <details> and <summary> are plain HTML: the browser
// opens and closes it for us, so no useState is needed.
function InfoSection({ title, children, open = false }) {
  return (
    <details open={open} className="group border-b border-line py-4">
      <summary className="eyebrow flex cursor-pointer list-none items-center justify-between">
        {title}
        {/* "+" turns into "−" when open, using the group-open: variant */}
        <span className="text-base group-open:hidden">+</span>
        <span className="hidden text-base group-open:inline">−</span>
      </summary>
      <div className="mt-3 text-sm leading-relaxed text-muted">{children}</div>
    </details>
  );
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  const related = await getRelatedProducts(product.category, product.id);
  const reviewCount = product.reviews?.length ?? 0;

  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 md:px-8">
      {/* Breadcrumb: shows where you are in the shop */}
      <nav className="eyebrow flex flex-wrap gap-2 text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span>/</span>
        <Link href="/#shop" className="hover:text-ink">{categoryLabel(product.category)}</Link>
        <span>/</span>
        <span className="text-ink">{product.title}</span>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-12">
        {/* Left: gallery. Some products may have no images array, so fall back to the thumbnail */}
        <div className="md:col-span-7">
          <ImageGallery
            images={product.images?.length ? product.images : [product.thumbnail]}
            title={product.title}
          />
        </div>

        {/* Right: info. "md:sticky" keeps it on screen while the gallery scrolls past */}
        <div className="md:sticky md:top-32 md:col-span-5 md:self-start">
          <p className="eyebrow text-muted">{product.brand ?? categoryLabel(product.category)}</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight md:text-5xl">{product.title}</h1>

          {/* Price, plus the old price and discount if it's on sale */}
          <div className="mt-4 flex items-baseline gap-3">
            <p className={`text-xl ${isOnSale(product) ? "text-accent" : ""}`}>
              {formatPrice(product.price)}
            </p>
            {isOnSale(product) && (
              <>
                <p className="text-muted line-through">{formatPrice(getOriginalPrice(product))}</p>
                <span className="eyebrow text-accent">−{Math.round(product.discountPercentage)}%</span>
              </>
            )}
          </div>

          {/* Rating: links down to the reviews section */}
          <a href="#reviews" className="mt-3 inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
            <Stars rating={product.rating} /> {product.rating.toFixed(1)} · {reviewCount} reviews
          </a>

          <StockMessage stock={product.stock} />
          <AddToCartButton product={product} />

          <p className="mt-8 leading-relaxed">{product.description}</p>

          <div className="mt-8 border-t border-line">
            <InfoSection title="Details" open>
              <ul className="space-y-1">
                {product.brand && <li>Brand: {product.brand}</li>}
                <li>Category: {categoryLabel(product.category)}</li>
                {product.sku && <li>SKU: {product.sku}</li>}
                {product.warrantyInformation && <li>{product.warrantyInformation}</li>}
              </ul>
            </InfoSection>
            <InfoSection title="Shipping">
              {product.shippingInformation ?? "Ships in 3–5 business days."} Free on orders over $100.
            </InfoSection>
            <InfoSection title="Returns">
              {product.returnPolicy ?? "30-day return policy."}
            </InfoSection>
          </div>
        </div>
      </div>

      {/* Some products may have no reviews, so default to an empty list */}
      <Reviews reviews={product.reviews ?? []} rating={product.rating} />

      {/* "You might also like": reuses the same ProductCard as the shop grid */}
      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-serif text-4xl">You might also like</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}