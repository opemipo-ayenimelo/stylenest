// The categories StyleNest sells, with a friendly name and a product to use as the cover image.
// Keeping this list in one place means the home page, filters and product page all agree.
export const CATEGORIES = [
  { slug: "womens-dresses", label: "Dresses", coverId: 178 },
  { slug: "tops", label: "Tops", coverId: 166 },
  { slug: "womens-bags", label: "Bags", coverId: 174 },
  { slug: "womens-shoes", label: "Heels & Flats", coverId: 187 },
  { slug: "mens-shirts", label: "Men's Shirts", coverId: 85 },
  { slug: "mens-shoes", label: "Sneakers", coverId: 88 },
];

// Just the slugs, e.g. ["womens-dresses", "tops", ...]
export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug);

// "womens-dresses" → "Dresses" (falls back to the slug if it isn't in the list)
export function categoryLabel(slug) {
  const found = CATEGORIES.find((c) => c.slug === slug);
  return found ? found.label : slug;
}
