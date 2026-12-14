"use client"; // Error pages must be client components (they use a button click)

// Next.js shows this file automatically if a page throws an error,
// for example when the DummyJSON API is down.
// `retry` is a function from Next.js that tries to load the page again.
export default function Error({ retry }) {
  return (
    <main className="mx-auto max-w-6xl p-4 md:p-8 text-center">
      <h1 className="mt-12 text-3xl font-bold">Oops! Something went wrong.</h1>
      <p className="mt-2 text-gray-400">
        We couldn&apos;t load the products. Please check your connection and try again.
      </p>
      <button
        onClick={() => retry()}
        className="mt-6 rounded-full bg-white px-6 py-2 text-black"
      >
        Try again
      </button>
    </main>
  );
}
