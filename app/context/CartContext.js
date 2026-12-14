"use client"; // Context uses state, so it runs in the browser

import { createContext, useContext, useState } from "react";

// 1. Create the context: an empty "box" that any component can read from
const CartContext = createContext(null);

// 2. The provider holds the real cart data and wraps the whole app (see layout.js).
//    Every component inside it can use the cart.
export function CartProvider({ children }) {
  // Each item looks like: { id, title, price, thumbnail, stock, quantity }
  const [items, setItems] = useState([]);

  // Add a product. If it's already in the cart, increase the quantity instead.
  function addToCart(product) {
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
      value={{ items, addToCart, updateQuantity, removeFromCart, clearCart, cartCount, cartTotal }}
    >
      {children}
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
