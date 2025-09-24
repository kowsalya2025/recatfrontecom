import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../store/slices/cartSlice";

export default function Product({ product }) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addItem({ product, quantity: 1 }));
  };

  return (
    <div className="border p-3 rounded-md shadow-sm">
      <h3 className="text-lg font-bold">{product.name}</h3>
      <p>${product.price}</p>
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-3 py-1 rounded-md"
      >
        Add to Cart
      </button>
    </div>
  );
}
