import Link from "next/link";
import { isOnSale, getOriginalPrice, formatPrice } from "../lib/price";

// One product card. Used in the shop grid and in "You might also like".
export default function ProductCard({ product }) {
  const onSale = isOnSale(product);

  return (
    <Link href={`/products/${product.id}`}>
      <div className="relative rounded-lg border border-gray-700 p-4 transition hover:scale-105 hover:border-white">
        {/* Sale badge in the top-left corner */}
        {onSale && (
          <span className="absolute left-2 top-2 z-10 rounded-full bg-pink-600 px-2 py-0.5 text-xs font-bold text-white">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}

        <img
          src={product.thumbnail}
          alt={product.title}
          className="aspect-square w-full rounded object-cover"
        />
        <h2 className="mt-3 font-semibold">{product.title}</h2>

        <p className="text-gray-400">
          {formatPrice(product.price)}
          {/* Crossed-out old price, only for sale items */}
          {onSale && (
            <span className="ml-2 text-sm text-gray-500 line-through">
              {formatPrice(getOriginalPrice(product))}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
