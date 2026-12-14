// Shown automatically while a product page is loading.
export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 md:px-8">
      <div className="h-3 w-56 animate-pulse bg-stone" />

      <div className="mt-6 grid gap-10 md:grid-cols-12">
        {/* Image placeholder */}
        <div className="aspect-[4/5] animate-pulse bg-stone md:col-span-7" />

        {/* Text placeholders */}
        <div className="md:col-span-5">
          <div className="h-3 w-24 animate-pulse bg-stone" />
          <div className="mt-4 h-12 w-3/4 animate-pulse bg-stone" />
          <div className="mt-4 h-6 w-28 animate-pulse bg-stone" />
          <div className="mt-8 h-14 w-full animate-pulse bg-stone" />
          <div className="mt-8 h-3 w-full animate-pulse bg-stone" />
          <div className="mt-2 h-3 w-full animate-pulse bg-stone" />
          <div className="mt-2 h-3 w-2/3 animate-pulse bg-stone" />
        </div>
      </div>
    </main>
  );
}
