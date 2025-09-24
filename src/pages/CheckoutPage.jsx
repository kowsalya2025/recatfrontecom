import React from "react";
import { useSelector } from "react-redux";

export default function CheckoutPage() {
  const cart = useSelector((state) => state.cart.items);
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    alert("Payment successful! 🎉");
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      {cart.map((item) => (
        <div key={item.product.id} className="flex justify-between py-2">
          <span>{item.product.name} x {item.quantity}</span>
          <span>${item.product.price * item.quantity}</span>
        </div>
      ))}
      <h3 className="text-xl font-bold mt-4">Total: ${total.toFixed(2)}</h3>
      <button
        onClick={handleCheckout}
        className="bg-blue-500 text-white px-4 py-2 mt-4 rounded-md"
      >
        Pay Now
      </button>
    </div>
  );
}
