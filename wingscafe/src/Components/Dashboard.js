import React from "react";

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p>Welcome to Wings Cafe Inventory System</p>

      <div className="card-grid">
        <div className="card">
          <span>📦</span>
          Manage Products
        </div>
        <div className="card">
          <span>💰</span>
          Sales
        </div>
        <div className="card">
          <span>👥</span>
          Customers
        </div>
        <div className="card">
          <span>📊</span>
          Reports
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
