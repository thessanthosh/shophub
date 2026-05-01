import { useState } from "react";
import CartContext from "./CartContext";
import { getProductById } from "../data/products";

export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // ➕ Add to cart
  function addToCart(productId) {
    const existing = cartItems.find((item) => item.id === productId);

    if (existing) {
      setCartItems(
        cartItems.map((item) =>
          item.id === productId
            ? { id: productId, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCartItems([...cartItems, { id: productId, quantity: 1 }]);
    }
  }

  // 🛒 Fetch product details from API
  async function getCartItemsWithProducts() {
    const items = await Promise.all(
      cartItems.map(async (item) => {
        try {
          const product = await getProductById(item.id);
          return { ...item, product };
        } catch {
          return null;
        }
      }),
    );

    return items.filter(Boolean);
  }

  // ❌ Remove item
  function removeFromCart(productId) {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  }

  // 🔄 Update quantity
  function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(
      cartItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    );
  }

  // 💰 TEMP total (will fix later with backend)
  function getCartTotal() {
    return cartItems.reduce((total, item) => {
      const product = getProductById(item.id);
      return total + item.quantity * (product?.price || 0);
    }, 0);
  }

  // 🧹 Clear cart
  function clearCart() {
    setCartItems([]);
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        getCartItemsWithProducts,
        removeFromCart,
        updateQuantity,
        getCartTotal,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
