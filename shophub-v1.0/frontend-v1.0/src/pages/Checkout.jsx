import { useCart } from "../context/useCart";
import { useEffect, useState } from "react";

export default function Checkout() {
  const {
    cartItems,
    getCartItemsWithProducts,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [items, setItems] = useState([]);

  // ✅ LOAD PRODUCTS FROM API
  useEffect(() => {
    async function loadCart() {
      const data = await getCartItemsWithProducts();
      setItems(data);
    }

    loadCart();
  }, [cartItems]);

  // ✅ FIX TOTAL
  const total = items.reduce((total, item) => {
    return total + item.quantity * (item.product?.price || 0);
  }, 0);

  function placeOrder() {
    if (items.length === 0) {
      alert("Cart is empty!");
      return;
    }

    alert("Order placed successfully 🎉");
    clearCart();
  }

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Checkout</h1>

        <div className="checkout-container">
          <div className="checkout-items">
            <h2 className="checkout-section-title">Order Summary</h2>

            {items.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              items.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <img
                    src={item.product?.image}
                    alt={item.product?.name}
                    className="checkout-item-image"
                  />

                  <div className="checkout-item-details">
                    <h3>{item.product?.name}</h3>
                    <p>${item.product?.price} each</p>
                  </div>

                  <div className="checkout-item-controls">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>

                    <p>
                      ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                    </p>

                    <button onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="checkout-summary">
            <h2>Total</h2>

            <p>Subtotal: ${total.toFixed(2)}</p>
            <p>Total: ${total.toFixed(2)}</p>

            <button onClick={placeOrder}>Place Order</button>
          </div>
        </div>
      </div>
    </div>
  );
}
