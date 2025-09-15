import React from "react";

export default function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <h2>Wings Cafe Inventory</h2>
      <div>
        <button onClick={() => setPage("dashboard")}>Dashboard</button>
        <button onClick={() => setPage("products")}>Products</button>
        <button onClick={() => setPage("sales")}>Sales</button>
        <button onClick={() => setPage("customers")}>Customers</button>
        <button onClick={() => setPage("reports")}>Reports</button>
      </div>
    </nav>
  );
}
