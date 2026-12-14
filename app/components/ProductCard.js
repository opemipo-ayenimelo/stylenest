import Link from "next/link";
import { isOnSale, getOriginalPrice, formatPrice } from "../lib/price";
import { categoryLabel } from "../lib/categories";

// One product card. Used in the shop grid and in "You might also like".
export default function ProductCard({ product }) {
  const onSale = isOnSale(product);
  // A second photo to show on hover (if the product has one)
  const hoverImage = product.images?.[1];

  return (
    // "group" lets child elements react when the whole card is hovered (group-hover:...)
    <Link href={`/products/${product.id}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-stone">
        {/* Sale label in the top-left corner */}
        {onSale && (
          <span className="eyebrow absolute left-3 top-3 z-10 bg-paper px-2 py-1 text-accent">
            −{Math.round(product.discountPercentage)}%
          </span>
        )}

        <img
          src={product.thumbnail}
          alt={product.title}
          className={`absolute inset-0 h-full w-full object-contain p-6 transition duration-500 ${
            hoverImage ? "group-hover:opacity-0" : "group-hover:scale-105"
          }`}
        />
        {/* Second image fades in on hover */}
        {hoverImage && (
          <img
            src={hoverImage}
            alt=""
            className="absolute inset-0 h-full w-full object-contain p-6 opacity-0 transition duration-500 group-hover:opacity-100"
          />
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow text-muted">{categoryLabel(product.category)}</p>
          <h3 className="mt-1 text-sm group-hover:underline group-hover:underline-offset-4">{product.title}</h3>
        </div>
        <p className="text-right text-sm">
          <span className={onSale ? "text-accent" : ""}>{formatPrice(product.price)}</span>
          {/* Crossed-out old price, only for sale items */}
          {onSale && (
            <span className="block text-xs text-muted line-through">
              {formatPrice(getOriginalPrice(product))}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
