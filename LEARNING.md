# Learning guide: how the new StyleNest features work

This guide walks through every feature added to StyleNest, in the order it was built.
For each one: **what it does, which files changed, the new idea behind it, and something to try yourself.**

Tip: run `git log --oneline` to see one commit per feature. To see exactly what changed in a commit, run `git show <commit id>`, for example `git show a9d1b35`.

---

## The big idea first: server vs client components

Next.js has two kinds of components:

| | Server component (the default) | Client component (`"use client"` at the top) |
|---|---|---|
| Runs | on the server, before the page is sent | in the visitor's browser |
| Good for | fetching data (`await fetch(...)`) | anything interactive: clicks, typing, `useState` |
| Can use `useState`, `onClick`, `localStorage`? | ❌ | ✅ |

StyleNest uses both. `app/page.js` (server) fetches the products, then passes them to `ProductGrid.js` (client), which handles search and sorting.

**Rule of thumb:** keep pages as server components, and pull the small interactive parts out into client components. That's why the "Add to cart" button is its own file (`AddToCartButton.js`) instead of turning the whole product page into a client component.

---

## Part 1: Quick wins

### 1. "No products found" message
**File:** `app/components/ProductGrid.js`

**Concept: conditional rendering.** JSX has no `if`, so we use the *ternary operator*: `condition ? A : B`.

```js
{sortedProducts.length === 0 ? (
  <p>No products found</p>   // shown when the list is empty
) : (
  <div>...the grid...</div>  // shown otherwise
)}
```

The "Clear filters" button calls `setSearch("")` and `setCategory("all")`. Changing state makes React re-run the component, so the grid comes back by itself.

**Try it:** change the message text, or show the search word in it: `No products match "{search}"`.

### 2. Loading states
**Files:** `app/loading.js`, `app/products/[id]/loading.js`

**Concept: Next.js special files.** Name a file `loading.js` and Next.js shows it **automatically** while the `page.js` next to it is still waiting for its data. You don't write any `useState` or `if (loading)` yourself.

The grey boxes are a "skeleton": they match the shape of the real page, so nothing jumps around when it loads. Tailwind's `animate-pulse` makes them gently fade in and out.

**Try it:** in Chrome DevTools → Network tab, set throttling to "Slow 4G", then click a product. You'll see the skeleton.

### 3. Error state
**Files:** `app/error.js`, `app/not-found.js`, `app/page.js`, `app/products/[id]/page.js`

**Concepts:**
- `res.ok` is `true` when the server answered with success (status 200–299). If it's `false`, we `throw new Error(...)`.
- Throwing inside a page makes Next.js show `error.js` instead of crashing.
- `error.js` **must** be a client component, because it has a "Try again" button. Next.js gives it a `retry` function. (Older tutorials call it `reset`.)
- `notFound()` from `next/navigation` shows `not-found.js`. We use it when DummyJSON says a product doesn't exist (status 404).

**Try it:** visit `/products/99999` to see the 404 page. To see the error page, change the URL in `app/page.js` to something wrong, refresh, then change it back.

### 4. Sort dropdown
**File:** `app/components/ProductGrid.js`

**Concepts:**
- A **controlled `<select>`**: its `value` comes from state, and `onChange` updates that state.
- **`.sort((a, b) => ...)`**: return a negative number to put `a` first, and a positive number to put `b` first. So `a.price - b.price` sorts from cheapest to most expensive.
- **Why `[...filteredProducts].sort(...)`?** `.sort()` changes the array it's called on. `[...array]` makes a copy first, because in React you should never change data in place.

The data flows like this: `products` → **filter** (search + category) → **sort** → shown on screen.

### 5. Sale badge and crossed-out price
**Files:** `app/lib/price.js` (new), `app/components/ProductCard.js` (new), `ProductGrid.js`, product page

- `price.js` holds small **helper functions** (`isOnSale`, `getOriginalPrice`, `formatPrice`), so the maths lives in one place and both pages use it.
- DummyJSON's `price` is what you pay now. The old price is `price / (1 - discount / 100)`.
- Almost every product has *some* discount, so only discounts of **15% or more** count as a sale. Otherwise every card would have a badge. You can change `SALE_THRESHOLD` in `price.js`.
- The product card moved into its own **reusable component**, `ProductCard.js`. Feature 10 reuses it.
- `{onSale && <span>...</span>}` is shorthand for "show this only if `onSale` is true".

### 6. Stock message
**File:** `app/products/[id]/page.js` (the `StockMessage` component at the top)

A small component with **early returns**: `if (stock === 0) return ...`, then `if (stock < 10) return ...`, and otherwise "In stock". A component can live in the same file as the page when it's only used there.

### 7. Footer
**Files:** `app/components/Footer.js`, `app/layout.js`

`layout.js` wraps **every page**, so anything you put there (Navbar, Footer) appears everywhere. `new Date().getFullYear()` keeps the © year up to date automatically.

---

## Part 2: Product page upgrade

### 8. Image gallery
**File:** `app/components/ImageGallery.js` (new)

`useState(images[0])` remembers which image is selected. Clicking a thumbnail calls `setSelected(image)`. The selected thumbnail gets a white border, and the others are faded (`opacity-60`).

It's a client component (it needs `useState`) used inside a server page. That's the "small interactive parts" rule from the start of this guide.

### 9. Reviews with stars
**Files:** `app/components/Stars.js`, `app/components/Reviews.js` (new)

- `"★".repeat(4)` gives `★★★★`. Filled stars are yellow, and the rest are grey.
- `role="img"` + `aria-label="Rated 4 out of 5"` means screen readers say something useful instead of "star star star…".
- `new Date(review.date).toLocaleDateString(...)` turns `2025-04-30T09:41:02.053Z` into `30 Apr 2025`.
- `product.reviews ?? []`: `??` means "use the right side if the left is `null` or `undefined`". It stops a crash if a product has no reviews.

### 10. "You might also like"
**File:** `app/products/[id]/page.js` (`getRelatedProducts`)

This fetches `https://dummyjson.com/products/category/<category>`, removes the current product with `.filter(...)`, then keeps 4 with `.slice(0, 4)`. If this request fails, the function returns `[]`, so the rest of the page still works. The cards are the same `ProductCard` from feature 5, which shows why reusable components are worth it.

---

## Part 3: The cart

### 11. React Context (the cart's "brain")
**Files:** `app/context/CartContext.js` (new), `app/layout.js`

**The problem:** the Navbar, the product page and the cart page all need the same cart. Passing it down through props would mean threading it through every component in between ("prop drilling").

**The solution: Context.** Think of it as a noticeboard that any component can read.

1. `createContext()` makes the noticeboard.
2. `CartProvider` holds the real data (`useState`) and puts it on the board. It wraps the whole app in `layout.js`.
3. Any component calls `useCart()` to read the cart or call `addToCart`, `removeFromCart`, and so on.

```js
const { items, addToCart, cartCount } = useCart();
```

Other details:
- `cartCount` and `cartTotal` are **worked out** from `items` with `.reduce(...)`, so they're not extra state. Keep state as small as possible and calculate everything else.
- `setItems((currentItems) => ...)` is the **function form** of a state update. It always works with the latest value.
- `{ ...item, quantity: 2 }` copies an object and changes one field (the "spread" operator).
- In React 19 you write `<CartContext value={...}>`. Older code writes `<CartContext.Provider value={...}>`. They do the same thing.

### 12. "Add to cart" button
**File:** `app/components/AddToCartButton.js` (new)

This is a tiny client component that calls `addToCart(product)`. It's disabled when stock is 0. `addToCart` also makes sure you can't add more than are in stock.

### 13. Cart count in the Navbar
**File:** `app/components/Navbar.js`

The Navbar became a client component so it can call `useCart()`. When the cart changes, **every component using `useCart()` re-renders**, so the number updates by itself.

### 14. Cart page
**File:** `app/cart/page.js` (new)

Creating `app/cart/page.js` automatically creates the `/cart` URL. That's how App Router routing works. The page shows each item with −/+ buttons (`updateQuantity`), a Remove button (`removeFromCart`), line totals (`price × quantity`) and the overall `cartTotal`. An empty cart gets its own friendly message.

### 15. localStorage
**File:** `app/context/CartContext.js`

**localStorage** is a small storage space in the browser that keeps data after a refresh. It only stores **text**, so:
- saving: `localStorage.setItem("stylenest-cart", JSON.stringify(items))` (array → text)
- loading: `JSON.parse(localStorage.getItem("stylenest-cart"))` (text → array)

**Why `useEffect`?** Next.js first builds the page on the **server**, where `localStorage` doesn't exist. `useEffect` only runs **in the browser, after the first render**. So:
1. The first effect runs once (`[]`) and loads the saved cart.
2. The second effect runs every time `items` changes (`[items, loaded]`) and saves it.
3. The `loaded` flag stops us saving an empty `[]` over your real cart before it has been read. The cart page also uses it to show "Loading your cart..." instead of briefly saying the cart is empty.

The `eslint-disable-next-line` comment tells the linter that this `setItems` inside an effect is on purpose. The comment above it explains why.

**Try it:** add items, refresh, and the cart is still there. In DevTools → Application → Local Storage → `localhost:3000` you can see the saved text.

### 16. "Added to cart ✓" toast
**Files:** `app/components/Toast.js` (new), `CartContext.js`

- The toast message is state in `CartProvider`, and `<Toast />` is drawn there too, so it works on every page.
- `setTimeout(..., 2500)` hides it after 2.5 seconds.
- **`useRef`** stores the timer id. It's like state that doesn't cause a re-render when it changes. We use it to `clearTimeout` the old timer if you click again quickly.
- `role="status"` makes screen readers announce the message.

---

## Part 4: Checkout

### 17. Checkout page
**File:** `app/checkout/page.js` (new)

- **Controlled form:** one state object `{ name, email, address }`, and one `handleChange` that uses each input's `name` to update the right field: `[e.target.name]: e.target.value`.
- `e.preventDefault()` stops the browser's default "reload the page on submit".
- `required` and `type="email"` let the **browser** check the inputs for us, with no extra code.
- `useRouter()` + `router.push(...)` changes the page from code.

### 18. Thank-you page
**File:** `app/checkout/success/page.js` (new)

The checkout page clears the cart (`clearCart()`), makes a fake order number and goes to `/checkout/success?order=SN-123456`. The thank-you page is a **server component** that reads `searchParams` (the `?order=...` part of the address). Only the order number goes in the address, never the customer's name or email, because addresses get saved in browser history and logs.

---

## Part 5: Polish

### 19. Mobile menu
**File:** `app/components/Navbar.js`

- `useState(false)` remembers whether the menu is open, and `setMenuOpen(!menuOpen)` flips it.
- Tailwind's **responsive prefixes**: `hidden md:flex` means "hidden on small screens, shown from 768px up", and `md:hidden` means the opposite.
- `aria-expanded` tells screen readers whether the menu is open.
- Clicking a link calls `closeMenu()`, so the menu doesn't stay open on the new page.

A separate commit also made the cart rows stack on phones (`flex-col sm:flex-row`) and reduced page padding on small screens (`p-4 md:p-8`).

### 20. README
The README lists the new features, shows screenshots from `docs/screenshots/`, and has an updated project structure.

---

## Practice ideas (to really make it stick)

1. **Easy:** add a "Free shipping over $100" line on the cart page that only shows when `cartTotal >= 100`.
2. **Easy:** add a "Clear cart" button on the cart page using `clearCart`.
3. **Medium:** add an "Add to cart" button directly on each `ProductCard` (hint: it must be a client component, and clicking it shouldn't follow the link: look up `e.preventDefault()`).
4. **Medium:** add a quantity picker on the product page before "Add to cart".
5. **Harder:** a wishlist ❤️, built exactly like the cart: a `WishlistContext` + localStorage.

---

## Part 6: The redesign (from "basic" to a minimalist fashion store)

The goal: look like a real fashion brand, not a default template. Run `git log --oneline` to see the redesign commits (they start with "Redesign").

### What makes a site look "basic" (and what we changed)

| Basic | Now |
|---|---|
| Default system font everywhere | Two chosen fonts: a **serif** for headlines (Instrument Serif), a clean **sans** for text (Hanken Grotesk) |
| Random grey/white/pink colours | A small **palette**: paper, ink, stone, line, muted, plus one **accent** used only for sale prices |
| Rounded pills, boxes, borders on everything | Sharp corners, thin lines, lots of space |
| Gradient banner | An **editorial hero**: big serif headline + photo collage |
| Products dropped on a black background | Product photos on soft **stone tiles**, with a second photo on hover |

The rule designers use: **fewer choices, used consistently**. Two fonts, five colours, one button style.

### Design tokens (`app/globals.css`)
In Tailwind v4 you add your own colours inside `@theme`:

```css
@theme {
  --color-paper: #f7f5f1;
  --color-ink: #161513;
}
```

Tailwind then makes classes for them automatically: `bg-paper`, `text-ink`, `border-ink`, and even `bg-ink/80` (80% opacity). Change the colour in **one place** and the whole site updates. These named values are called **design tokens**.

`@utility eyebrow { ... }` makes our own class, `eyebrow`, for the small uppercase labels ("THE NEW SEASON EDIT"), so we don't repeat the same 3 classes everywhere.

### Fonts with `next/font` (`app/layout.js`)
`Instrument_Serif(...)` and `Hanken_Grotesk(...)` download the fonts **when the site is built**, and Next.js serves them from your own site (fast, no flash of the wrong font). Each font is put in a CSS variable (`--font-instrument`), and `globals.css` connects it to Tailwind's `font-serif`.

Bug we hit: at first the fonts didn't show up! `next/font` puts its variables on `<body>`, but `@theme` puts Tailwind's variables on the page root, where `--font-instrument` doesn't exist yet. The fix is `@theme inline`, which makes Tailwind use the variable directly. (That's why the original template had `inline` too.)

### New layout tricks
- **CSS grid with 12 columns** (`md:grid-cols-12`, `md:col-span-7`): the classic way to lay out a page. The hero, product page and bag all use it.
- **`sticky`**: the header (`sticky top-0`) and the product info / order summary (`md:sticky md:top-32`) stay on screen while you scroll.
- **`group` and `group-hover:`**: hovering a product card (the "group") changes things inside it, like fading in the second photo.
- **`<details>` / `<summary>`**: plain HTML fold-out sections, used for Details / Shipping / Returns. The browser handles opening and closing, so no `useState` needed. `group-open:` styles things when it's open.
- **Responsive stacking**: `flex-col sm:flex-row` means "stacked on phones, side by side from 640px".

### New small features that came with the redesign
- **`app/lib/categories.js`**: friendly names ("Dresses" instead of `womens-dresses`) and cover images, kept in **one list** that the home page, filters and product page all use.
- **Category tiles** filter the grid and smoothly scroll to it with `scrollIntoView({ behavior: "smooth" })`.
- **Shipping** (`getShipping` in `price.js`): free over $100, otherwise $9.99. The new **`OrderSummary`** component shows it on both the bag and checkout pages, with a progress bar (an inner `div` whose `width` is a percentage).
- **`children` prop**: `OrderSummary` shows whatever you put between its tags. The bag page puts a Checkout button there; the checkout page puts nothing.

### Try it
1. Change `--color-accent` in `globals.css` to another colour (e.g. `#1f4d3a`, a deep green) and watch every sale price change.
2. Change the hero headline in `app/components/Hero.js`, or pick different products by changing `HERO_IDS`.
3. Change `FREE_SHIPPING_MIN` in `app/lib/price.js` to `50` and watch the progress bar in your bag.
