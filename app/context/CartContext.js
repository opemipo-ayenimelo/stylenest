"use client"; // Context uses state, so it runs in the browser

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Toast from "../components/Toast";

// The name our cart is saved under in localStorage
const STORAGE_KEY = "stylenest-cart";

// 1. Create the context: an empty "box" that any component can read from
const CartContext = createContext(null);

// 2. The provider holds the real cart data and wraps the whole app (see layout.js).
//    Every component inside it can use the cart.
export function CartProvider({ children }) {
  // Each item looks like: { id, title, price, thumbnail, stock, quantity }
  const [items, setItems] = useState([]);
  // Becomes true once we've read the saved cart (so we don't overwrite it with [])
  const [loaded, setLoaded] = useState(false);
  // The toast message ("" = hidden)
  const [toast, setToast] = useState("");
  // useRef remembers a value between renders without causing a re-render.
  // We use it to keep the toast's timer id, so we can cancel it.
  const toastTimer = useRef(null);

  // When the app first opens in the browser: load the saved cart from localStorage.
  // This must happen in useEffect, because localStorage only exists in the browser,
  // not on the server where Next.js first renders the page.
  // (React's linter warns about setting state in an effect. Here it's on purpose:
  // reading localStorage during the first render would make the server and browser
  // show different HTML, which React calls a "hydration error".)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setItems(JSON.parse(saved)); // text → array
      }
    } catch {
      // Saved data was broken: just start with an empty cart
    }
    setLoaded(true);
  }, []); // [] = run only once

  // Every time the items change: save them. localStorage can only store text, so we use JSON.stringify.
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, loaded]);

  // Show a toast message for 2.5 seconds
  function showToast(message) {
    setToast(message);
    clearTimeout(toastTimer.current); // if one was already showing, restart the timer
    toastTimer.current = setTimeout(() => setToast(""), 2500);
  }

  // Add a product. If it's already in the cart, increase the quantity instead.
  function addToCart(product) {
    // Tell the user if they've already added every one in stock
    const existing = items.find((item) => item.id === product.id);
    if (existing && existing.quantity >= product.stock) {
      showToast(`Sorry, only ${product.stock} in stock`);
      return;
    }
    showToast("Added to cart ✓");

    setItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === product.id);

      if (existing) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) } // never more than in stock
            : item
        );
      }

      // Only keep the fields the cart needs
      const newItem = {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        stock: product.stock,
        quantity: 1,
      };
      return [...currentItems, newItem];
    });
  }

  // Set an item's quantity (used by the + and - buttons on the cart page)
  function updateQuantity(id, quantity) {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) } // keep between 1 and stock
          : item
      )
    );
  }

  // Remove one product from the cart
  function removeFromCart(id) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  }

  // Empty the whole cart (used after checkout)
  function clearCart() {
    setItems([]);
  }

  // Values worked out from the items (no extra state needed)
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  // 3. Share everything with the components inside.
  //    (In React 19 you can write <CartContext value={...}>. Older code uses <CartContext.Provider>.)
  return (
    <CartContext
      value={{ items, loaded, addToCart, updateQuantity, removeFromCart, clearCart, cartCount, cartTotal }}
    >
      {children}
      <Toast message={toast} />
    </CartContext>
  );
}

// 4. A shortcut hook: components call useCart() to get the cart
export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return cart;
}
