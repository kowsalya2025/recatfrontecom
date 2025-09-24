import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../store/slices/cartSlice";
import { Link } from "react-router-dom";

export default function CartPage() {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const handleQuantityChange = (id, qty) => {
    if (qty > 0) {
      dispatch(updateQuantity({ id, quantity: qty }));
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div
              key={item.product.id}
              className="flex justify-between items-center border-b py-2"
            >
              <span>{item.product.name}</span>
              <span>${item.product.price}</span>
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) =>
                  handleQuantityChange(item.product.id, Number(e.target.value))
                }
                className="w-16 border rounded"
              />
              <button
                onClick={() => dispatch(removeItem(item.product.id))}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="mt-4">
            <Link
              to="/checkout"
              className="bg-green-500 text-white px-4 py-2 rounded-md"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
