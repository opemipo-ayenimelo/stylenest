# StyleNest

A minimalist, editorial fashion store built with **Next.js**, **React** and **Tailwind CSS**, with a working shopping bag and checkout.

🔗 **Live demo:** [stylenest-seven.vercel.app](https://stylenest-seven.vercel.app/)

---

## Screenshots

![Home page: editorial hero with serif headline and product collage](docs/screenshots/home.jpg)

| The collection | Product page |
|---|---|
| ![Collection grid with text filters, sort and sale prices](docs/screenshots/collection.jpg) | ![Product page with gallery, breadcrumb and sticky details](docs/screenshots/product.jpg) |

| Shopping bag | Mobile |
|---|---|
| ![Bag page with order summary and free-shipping progress](docs/screenshots/cart.jpg) | ![Mobile home page](docs/screenshots/mobile.jpg) |

## Design

- **Minimalist, editorial look**: a warm off-white background, near-black text and one rust accent colour used only for sale prices.
- **Two fonts**: *Instrument Serif* for headlines and *Hanken Grotesk* for everything else, loaded with `next/font`.
- **Design tokens** in `app/globals.css` (`bg-paper`, `text-ink`, `bg-stone`, `text-muted`, `text-accent`), so colours are defined once and used everywhere.
- Sharp corners, thin dividing lines and plenty of white space instead of boxes and shadows.

## Features

### Home page
- **Editorial hero** with a product photo collage.
- **Store promises** strip (free shipping, returns, secure checkout).
- **Shop by category** tiles that filter the collection and scroll to it.

### Shopping
- **Product catalogue from a REST API**: products come from the [DummyJSON](https://dummyjson.com) API, filtered down to fashion categories (shirts, tops, dresses, shoes and bags).
- **Live search, category filters and sorting**: search updates as you type, and you can sort by price (low to high or high to low) or by rating. If nothing matches, a "No products found" message offers to clear the filters.
- **Sale prices**: products with a discount of 15% or more show the discount and their crossed-out original price.
- **Hover to see a second photo** on every product card.

### Product pages
- **Breadcrumb**, **image gallery** (click a thumbnail to change the main image) and **sticky product info** on desktop.
- **Stock message**: "In stock", "Only X left" or "Out of stock".
- **Fold-out Details, Shipping and Returns** sections, built with HTML `<details>`.
- **Customer reviews** with the average rating and stars.
- **"You might also like"**: up to 4 more products from the same category.

### Bag and checkout
- **Shopping bag shared across every page** using React Context.
- **Add to bag** button, with a small "Added to bag ✓" message. You can't add more than are in stock.
- **Bag count in the navbar**, e.g. `Bag (3)`.
- **Bag page**: change quantities, remove items, and see the subtotal, shipping and total.
- **Free shipping over $100**, with a progress bar showing how close you are.
- **Saved in localStorage**, so the bag is still there after a refresh.
- **Checkout form** (name, email, address) with an order summary, then a thank-you page with an order number. *This is a demo: no payment is taken.*

### Polish
- **Loading skeletons** while data loads, a friendly **error page** if the API fails, and a **404 page** for unknown products.
- **Responsive design** with a mobile menu and layouts that stack on small screens.
- **Sticky header** with an announcement bar, and a footer on every page.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, JavaScript (JSX) |
| Styling | Tailwind CSS v4 |
| State | React Context, `useState`, `useEffect`, localStorage |
| Data | DummyJSON REST API |
| Version control | Git, GitHub |
| Deployment | Vercel (automatic deployment on every push to `main`) |

## How it works

- **Server components** (`app/page.js`, `app/products/[id]/page.js`) fetch data from the API on the server, so pages arrive with products already in them.
- **Client components** (marked `"use client"`) handle everything interactive: search, sort, the image gallery, the cart and the forms.
- **`app/context/CartContext.js`** holds the cart. `CartProvider` wraps the whole app in `layout.js`, and any component can call `useCart()` to read or change the cart. The cart is saved to localStorage every time it changes.
- **Special Next.js files**: `loading.js` is shown while a page loads, `error.js` when something breaks, and `not-found.js` for unknown pages.

## Project structure

```
app/
├── cart/page.js               # Shopping bag page
├── checkout/
│   ├── page.js                # Checkout form + order summary
│   └── success/page.js        # "Thank you" page
├── components/
│   ├── AddToCartButton.js     # Adds a product to the cart
│   ├── Footer.js              # Site footer
│   ├── Hero.js                # Home page hero and photo collage
│   ├── ImageGallery.js        # Main image + clickable thumbnails
│   ├── Navbar.js              # Announcement bar, logo, links, bag count, mobile menu
│   ├── OrderSummary.js        # Subtotal, shipping, total (bag + checkout)
│   ├── ProductCard.js         # One product in a grid (sale price, hover photo)
│   ├── ProductGrid.js         # Category tiles, search, filters, sort and grid
│   ├── Reviews.js             # Customer reviews list
│   ├── Stars.js               # ★★★★☆ rating display
│   └── Toast.js               # "Added to bag" pop-up
├── context/CartContext.js     # Cart state shared across the app
├── lib/
│   ├── categories.js          # Category names and cover images
│   └── price.js               # Sale price and shipping helpers
├── products/[id]/
│   ├── page.js                # Product details page
│   └── loading.js             # Product page loading skeleton
├── error.js                   # Error page
├── loading.js                 # Home page loading skeleton
├── not-found.js               # 404 page
├── layout.js                  # Shared layout (Navbar, CartProvider, Footer)
├── globals.css                # Design tokens (colours, fonts) and Tailwind
└── page.js                    # Home page: fetches products
```

## Run it locally

```bash
git clone https://github.com/opemipo-ayenimelo/stylenest.git
cd stylenest
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## What I learned

- Building UIs from reusable React components and passing data with props
- Fetching data from a REST API with `async`/`await`, and handling errors with `res.ok`
- The difference between server and client components in Next.js
- Managing state with `useState`, and sharing it across the app with **React Context**
- Saving data in the browser with **localStorage** and `useEffect`
- Next.js special files: `loading.js`, `error.js` and `not-found.js`
- Dynamic routing and reading URL search params in the App Router
- Controlled forms in React
- Responsive layouts and a mobile menu with Tailwind CSS
- Building a design system with Tailwind v4 theme tokens and `next/font`
- Deploying with Vercel and continuous deployment from GitHub

## Ideas for later

- Use Next.js `<Image>` for automatic image optimisation
- A dark mode version of the design
- Wishlist / favourites

---

Product data and images are provided by [DummyJSON](https://dummyjson.com) for demonstration purposes.
