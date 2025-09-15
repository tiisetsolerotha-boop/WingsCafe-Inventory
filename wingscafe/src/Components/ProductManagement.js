import React, { useState, useEffect } from "react";

export default function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", category: "", price: "", quantity: "" });

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addProduct = () => {
    fetch("http://localhost:5000/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then(res => res.json())
      .then(newProduct => setProducts([...products, newProduct]));
  };

  const deleteProduct = (id) => {
    fetch(`http://localhost:5000/products/${id}`, { method: "DELETE" })
      .then(() => setProducts(products.filter(p => p.id !== id)));
  };

  return (
    <div className="container">
      <h1>Product Management</h1>
      <div className="form">
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="description" placeholder="Description" onChange={handleChange} />
        <input name="category" placeholder="Category" onChange={handleChange} />
        <input name="price" type="number" placeholder="Price" onChange={handleChange} />
        <input name="quantity" type="number" placeholder="Quantity" onChange={handleChange} />
        <button onClick={addProduct}>Add Product</button>
      </div>
      <table>
        <thead>
          <tr><th>Name</th><th>Category</th><th>Price</th><th>Qty</th><th>Action</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>M{p.price}</td>
              <td>{p.quantity}</td>
              <td><button onClick={() => deleteProduct(p.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
