import "./App.css";
import React, { useState } from "react";
import Dashboard from "./Components/Dashboard";
import ProductManagement from "./Components/ProductManagement";
import Sales from "./Components/Sales";
import Customers from "./Components/Customers";
import Reports from "./Components/Reports";
import Navbar from "./Components/Navbar";

export default function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div>
      <Navbar setPage={setPage} />
      {page === "dashboard" && <Dashboard />}
      {page === "products" && <ProductManagement />}
      {page === "sales" && <Sales />}
      {page === "customers" && <Customers />}
      {page === "reports" && <Reports />}
    </div>
  );
}
