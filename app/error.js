"use client"; // Error pages must be client components (they use a button click)

// Next.js shows this file automatically if a page throws an error,
// for example when the DummyJSON API is down.
// `retry` is a function from Next.js that tries to load the page again.
export default function Error({ retry }) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-24 text-center md:px-8">
      <p className="eyebrow text-muted">Something went wrong</p>
      <h1 className="mt-4 font-serif text-5xl">We couldn&apos;t load the collection.</h1>
      <p className="mt-4 text-muted">Please check your connection and try again.</p>
      <button
        onClick={() => retry()}
        className="mt-10 bg-ink px-8 py-4 text-sm text-paper hover:bg-ink/80"
      >
        Try again
      </button>
    </main>
  );
}
