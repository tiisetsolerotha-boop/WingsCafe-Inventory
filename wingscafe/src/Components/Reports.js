import React, { useState, useEffect } from "react";

export default function Reports() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/products").then(res => res.json()).then(setProducts);
    fetch("http://localhost:5000/sales").then(res => res.json()).then(setSales);
  }, []);

  const totalRevenue = sales.reduce((sum, s) => {
    const product = products.find(p => p.id === s.productId);
    return sum + (product ? product.price * s.quantity : 0);
  }, 0);

  return (
    <div className="container">
      <h1>Reports</h1>
      <h3>Total Products: {products.length}</h3>
      <h3>Total Sales: {sales.length}</h3>
      <h3>Total Revenue: M{totalRevenue}</h3>
    </div>
  );
}
