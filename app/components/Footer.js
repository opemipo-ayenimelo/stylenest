import Link from "next/link";

// Simple footer shown at the bottom of every page (added in layout.js)
export default function Footer() {
  // new Date().getFullYear() gives the current year, so it never goes out of date
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-gray-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 p-8 text-sm text-gray-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-bold text-white">StyleNest</p>
          <p>Fashion picks, made with Next.js and Tailwind CSS.</p>
        </div>

        <div className="flex gap-6">
          <Link href="/" className="hover:text-white">
            Shop
          </Link>
          <Link href="/cart" className="hover:text-white">
            Cart
          </Link>
          <a
            href="https://github.com/opemipo-ayenimelo/stylenest"
            target="_blank"
            className="hover:text-white"
          >
            GitHub
          </a>
        </div>

        <p>© {year} StyleNest. Demo store, no real orders.</p>
      </div>
    </footer>
  );
}
