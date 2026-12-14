import Link from "next/link";

// Next.js shows this file when a page doesn't exist,
// or when our code calls notFound().
export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl p-4 md:p-8 text-center">
      <h1 className="mt-12 text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-gray-400">
        We couldn&apos;t find what you were looking for.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-white px-6 py-2 text-black"
      >
        Back to store
      </Link>
    </main>
  );
}
