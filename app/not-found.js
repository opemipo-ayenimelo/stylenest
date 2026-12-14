import Link from "next/link";

// Next.js shows this file when a page doesn't exist,
// or when our code calls notFound().
export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-24 text-center md:px-8">
      <p className="font-serif text-8xl">404</p>
      <h1 className="mt-4 font-serif text-4xl">This page has moved on.</h1>
      <p className="mt-4 text-muted">We couldn&apos;t find what you were looking for.</p>
      <Link href="/" className="mt-10 inline-block bg-ink px-8 py-4 text-sm text-paper hover:bg-ink/80">
        Back to the shop
      </Link>
    </main>
  );
}
