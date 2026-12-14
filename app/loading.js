// Next.js shows this file automatically while app/page.js is still
// fetching products. It's a "skeleton": grey boxes in the shape of the page.
export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl p-4 md:p-8">
      {/* Banner placeholder */}
      <div className="h-36 animate-pulse rounded-2xl bg-gray-800" />

      {/* Search bar placeholder */}
      <div className="mt-6 h-12 animate-pulse rounded-lg bg-gray-800" />

      {/* 8 product card placeholders */}
      <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-gray-800 p-4">
            <div className="aspect-square animate-pulse rounded bg-gray-800" />
            <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-gray-800" />
            <div className="mt-2 h-4 w-1/4 animate-pulse rounded bg-gray-800" />
          </div>
        ))}
      </div>
    </main>
  );
}
