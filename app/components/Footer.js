import Link from "next/link";

// Footer shown at the bottom of every page (added in layout.js)
export default function Footer() {
  // new Date().getFullYear() gives the current year, so it never goes out of date
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        {/* Big serif line */}
        <p className="max-w-xl font-serif text-4xl leading-tight md:text-5xl">
          Fewer, better things. <span className="italic text-paper/60">Made to be worn.</span>
        </p>

        <div className="mt-12 grid gap-8 border-t border-paper/20 pt-8 text-sm sm:grid-cols-3">
          <div>
            <p className="eyebrow text-paper/50">Shop</p>
            <ul className="mt-3 space-y-2">
              <li><Link href="/#shop" className="hover:text-paper/60">All products</Link></li>
              <li><Link href="/#categories" className="hover:text-paper/60">Categories</Link></li>
              <li><Link href="/cart" className="hover:text-paper/60">Your bag</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-paper/50">About</p>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="https://github.com/opemipo-ayenimelo/stylenest" target="_blank" className="hover:text-paper/60">
                  Source on GitHub
                </a>
              </li>
              <li>
                <a href="https://dummyjson.com" target="_blank" className="hover:text-paper/60">
                  Product data: DummyJSON
                </a>
              </li>
            </ul>
          </div>
          <div className="sm:text-right">
            <p className="font-serif text-2xl">StyleNest</p>
            <p className="mt-2 text-paper/50">© {year}. A demo store, no real orders.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
