import React, { useEffect, useState } from "react";
import api from "../api/axios";
import Product from "./Product";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api
      .get("products/")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {products.map((p) => (
        <Product key={p.id} product={p} />
      ))}
    </div>
  );
}
