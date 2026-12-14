import Link from "next/link";

// The ids of the products shown in the hero collage
const HERO_IDS = { main: 179, top: 187, bottom: 173 };

// Big editorial intro at the top of the home page
export default function Hero({ products }) {
  // Find a product by id in the list we already fetched
  const find = (id) => products.find((p) => p.id === id);
  const main = find(HERO_IDS.main);
  const top = find(HERO_IDS.top);
  const bottom = find(HERO_IDS.bottom);

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 pt-10 md:grid-cols-12 md:px-8 md:pt-16">
      {/* Left: text */}
      <div className="flex flex-col justify-end md:col-span-5 md:pb-10">
        <p className="eyebrow text-muted">The new season edit</p>
        <h1 className="mt-4 font-serif text-6xl leading-[0.95] tracking-tight md:text-8xl">
          Quiet pieces, <span className="italic">bold</span> presence.
        </h1>
        <p className="mt-6 max-w-sm text-muted">
          Dresses, shirts, bags and shoes chosen to be worn often and loved for longer.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link href="#shop" className="bg-ink px-8 py-4 text-sm text-paper transition hover:bg-ink/80">
            Shop the collection
          </Link>
          <Link href="#categories" className="text-sm underline underline-offset-4 hover:text-muted">
            Browse categories
          </Link>
        </div>
      </div>

      {/* Right: image collage. Each tile links to its product. */}
      {/* 5 columns × 2 rows: the big tile takes 3 columns and both rows */}
      <div className="grid aspect-[6/5] grid-cols-5 grid-rows-2 gap-3 md:col-span-7">
        {main && <HeroTile product={main} className="col-span-3 row-span-2" />}
        {top && <HeroTile product={top} className="col-span-2" />}
        {bottom && <HeroTile product={bottom} className="col-span-2" />}
      </div>
    </section>
  );
}

// One image tile with a small caption on hover
function HeroTile({ product, className }) {
  return (
    <Link href={`/products/${product.id}`} className={`group relative overflow-hidden bg-stone ${className}`}>
      <img
        src={product.images[0]}
        alt={product.title}
        className="h-full w-full object-contain p-6 transition duration-700 group-hover:scale-105"
      />
      <span className="eyebrow absolute bottom-3 left-3 bg-paper px-2 py-1 opacity-0 transition group-hover:opacity-100">
        {product.title}
      </span>
    </Link>
  );
}
