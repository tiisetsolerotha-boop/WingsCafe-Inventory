import React, { useState, useEffect } from "react";

export default function Sales() {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ productId: "", quantity: "", customerName: "" });

  useEffect(() => {
    fetch("http://localhost:5000/sales").then(res => res.json()).then(setSales);
    fetch("http://localhost:5000/products").then(res => res.json()).then(setProducts);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addSale = () => {
    fetch("http://localhost:5000/sales", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, productId: parseInt(form.productId), quantity: parseInt(form.quantity) })
    })
      .then(res => res.json())
      .then(newSale => setSales([...sales, newSale]));
  };

  return (
    <div className="container">
      <h1>Sales</h1>
      <div className="form">
        <select name="productId" onChange={handleChange}>
          <option value="">Select Product</option>
          {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <input name="quantity" type="number" placeholder="Quantity" onChange={handleChange} />
        <input name="customerName" placeholder="Customer Name" onChange={handleChange} />
        <button onClick={addSale}>Record Sale</button>
      </div>

      <table>
        <thead>
          <tr><th>Product ID</th><th>Quantity</th><th>Customer</th><th>Date</th></tr>
        </thead>
        <tbody>
          {sales.map(s => (
            <tr key={s.id}>
              <td>{s.productId}</td>
              <td>{s.quantity}</td>
              <td>{s.customerName}</td>
              <td>{new Date(s.date).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
