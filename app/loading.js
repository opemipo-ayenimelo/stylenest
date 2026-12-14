// Next.js shows this file automatically while app/page.js is still
// fetching products. It's a "skeleton": soft blocks in the shape of the page.
export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-4 pt-10 md:px-8 md:pt-16">
      <div className="grid gap-10 md:grid-cols-12">
        {/* Hero text placeholder */}
        <div className="flex flex-col justify-end gap-4 md:col-span-5">
          <div className="h-3 w-32 animate-pulse bg-stone" />
          <div className="h-16 w-full animate-pulse bg-stone" />
          <div className="h-16 w-3/4 animate-pulse bg-stone" />
          <div className="mt-4 h-12 w-48 animate-pulse bg-stone" />
        </div>
        {/* Hero image placeholder */}
        <div className="aspect-[6/5] animate-pulse bg-stone md:col-span-7" />
      </div>

      {/* Product card placeholders */}
      <div className="mt-24 grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-[4/5] animate-pulse bg-stone" />
            <div className="mt-3 h-3 w-1/3 animate-pulse bg-stone" />
            <div className="mt-2 h-3 w-2/3 animate-pulse bg-stone" />
          </div>
        ))}
      </div>
    </main>
  );
}
