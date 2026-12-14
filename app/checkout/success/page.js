import Link from "next/link";

// Thank-you page after checkout. The cart was already emptied on the checkout page.
// searchParams holds the "?order=SN-123456" part of the URL (in Next.js 15+ it's a Promise, so we await it).
export default async function OrderSuccessPage({ searchParams }) {
  const { order } = await searchParams;

  return (
    <main className="mx-auto max-w-2xl p-4 md:p-8 text-center">
      <p className="mt-12 text-6xl">🎉</p>
      <h1 className="mt-4 text-3xl font-bold">Thank you, your order is placed!</h1>
      {order && (
        <p className="mt-2 text-gray-400">
          Your order number is <span className="font-semibold text-white">{order}</span>
        </p>
      )}
      <p className="mt-2 text-gray-400">
        (This is a demo store, so nothing will actually be shipped.)
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-white px-6 py-2 text-black"
      >
        Continue shopping
      </Link>
    </main>
  );
}
