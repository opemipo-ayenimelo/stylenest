// Shown automatically while a product page is loading.
export default function Loading() {
  return (
    <main className="mx-auto max-w-4xl p-4 md:p-8">
      <div className="h-4 w-28 animate-pulse rounded bg-gray-800" />

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {/* Image placeholder */}
        <div className="aspect-square animate-pulse rounded-lg bg-gray-800" />

        {/* Text placeholders */}
        <div>
          <div className="h-4 w-24 animate-pulse rounded bg-gray-800" />
          <div className="mt-3 h-8 w-3/4 animate-pulse rounded bg-gray-800" />
          <div className="mt-3 h-7 w-20 animate-pulse rounded bg-gray-800" />
          <div className="mt-6 h-4 w-full animate-pulse rounded bg-gray-800" />
          <div className="mt-2 h-4 w-full animate-pulse rounded bg-gray-800" />
          <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-gray-800" />
        </div>
      </div>
    </main>
  );
}
