import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../store/slices/cartSlice";

export default function HomePage() {
  const dispatch = useDispatch();

  // Example hardcoded products (later fetch from Django API)
  const products = [
    { id: 1, name: "Laptop", price: 800 },
    { id: 2, name: "Shoes", price: 50 },
    { id: 3, name: "Headphones", price: 100 },
  ];

  const handleAddToCart = (product) => {
    dispatch(addItem({ product, quantity: 1 }));
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded p-4 flex flex-col items-center"
          >
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-gray-600">${product.price}</p>
            <button
              onClick={() => handleAddToCart(product)}
              className="bg-blue-500 text-white px-4 py-2 mt-2 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
