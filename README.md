# StyleNest

A responsive fashion e-commerce storefront built with **Next.js**, **React** and **Tailwind CSS**, with a working shopping cart and checkout.

🔗 **Live demo:** [stylenest-seven.vercel.app](https://stylenest-seven.vercel.app/)

---

## Screenshots

| Shop | Product page |
|---|---|
| ![Shop page with search, filters, sort and sale badges](docs/screenshots/home.jpg) | ![Product page with gallery, sale price and stock message](docs/screenshots/product.jpg) |

| Cart | Mobile menu |
|---|---|
| ![Cart page with quantities and total](docs/screenshots/cart.jpg) | ![Mobile view with the hamburger menu open](docs/screenshots/mobile.jpg) |

## Features

### Shopping
- **Product catalogue from a REST API**: products come from the [DummyJSON](https://dummyjson.com) API, filtered down to fashion categories (shirts, tops, dresses, shoes and bags).
- **Live search, category filters and sorting**: search updates as you type, and you can sort by price (low to high or high to low) or by rating. If nothing matches, a "No products found" message offers to clear the filters.
- **Sale badges**: products with a discount of 15% or more show a badge and their crossed-out original price.

### Product pages
- **Image gallery**: click a thumbnail to change the main image.
- **Stock message**: "In stock", "Only X left!" or "Out of stock".
- **Customer reviews** with star ratings.
- **"You might also like"**: up to 4 more products from the same category.

### Cart and checkout
- **Shopping cart shared across every page** using React Context.
- **Add to cart** button, with a small "Added to cart ✓" message. You can't add more than are in stock.
- **Cart count in the navbar**, e.g. `Cart (3)`.
- **Cart page**: change quantities, remove items and see the total.
- **Saved in localStorage**, so the cart is still there after a refresh.
- **Checkout form** (name, email, address) with an order summary, then a thank-you page with an order number. *This is a demo: no payment is taken.*

### Polish
- **Loading skeletons** while data loads, a friendly **error page** if the API fails, and a **404 page** for unknown products.
- **Responsive design** with a hamburger menu on small screens.
- **Footer** on every page.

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
├── cart/page.js               # Cart page
├── checkout/
│   ├── page.js                # Checkout form + order summary
│   └── success/page.js        # "Thank you" page
├── components/
│   ├── AddToCartButton.js     # Adds a product to the cart
│   ├── Footer.js              # Site footer
│   ├── ImageGallery.js        # Main image + clickable thumbnails
│   ├── Navbar.js              # Logo, links, cart count, mobile menu
│   ├── ProductCard.js         # One product in a grid (with sale badge)
│   ├── ProductGrid.js         # Search, filters, sort and product grid
│   ├── Reviews.js             # Customer reviews list
│   ├── Stars.js               # ★★★★☆ rating display
│   └── Toast.js               # "Added to cart" pop-up
├── context/CartContext.js     # Cart state shared across the app
├── lib/price.js               # Sale price helpers
├── products/[id]/
│   ├── page.js                # Product details page
│   └── loading.js             # Product page loading skeleton
├── error.js                   # Error page
├── loading.js                 # Home page loading skeleton
├── not-found.js               # 404 page
├── layout.js                  # Shared layout (Navbar, CartProvider, Footer)
├── globals.css                # Global styles and Tailwind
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
- Deploying with Vercel and continuous deployment from GitHub

## Ideas for later

- Use Next.js `<Image>` for automatic image optimisation
- A light theme (the design currently assumes a dark background)
- Wishlist / favourites

---

Product data and images are provided by [DummyJSON](https://dummyjson.com) for demonstration purposes.
