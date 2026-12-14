import Link from "next/link";

// Thank-you page after checkout. The cart was already emptied on the checkout page.
// searchParams holds the "?order=SN-123456" part of the URL (in Next.js 15+ it's a Promise, so we await it).
export default async function OrderSuccessPage({ searchParams }) {
  const { order } = await searchParams;

  return (
    <main className="mx-auto max-w-2xl px-4 py-24 text-center md:px-8">
      <p className="eyebrow text-muted">Order confirmed</p>
      <h1 className="mt-4 font-serif text-5xl leading-tight md:text-6xl">
        Thank you, your order is <span className="italic">placed!</span>
      </h1>
      {order && (
        <p className="mt-6">
          Order number <span className="border-b border-ink">{order}</span>
        </p>
      )}
      <p className="mt-2 text-sm text-muted">
        This is a demo store, so nothing will actually be shipped.
      </p>
      <Link href="/#shop" className="mt-10 inline-block bg-ink px-8 py-4 text-sm text-paper hover:bg-ink/80">
        Continue shopping
      </Link>
    </main>
  );
}
