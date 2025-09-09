"use client";
import React, { useEffect, useState } from "react";

export default function StockPage() {
  const [stock, setStock] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [newStock, setNewStock] = useState({
    productName: "",
    actualPrice: "",
    mrp: "",
    quantity: "",
  });

  useEffect(() => {
    fetch("/api/stock")
      .then((res) => res.json())
      .then((data) => setStock(data));
  }, []);

  function handleAdd() {
    if (!newStock.productName || !newStock.actualPrice || !newStock.mrp || !newStock.quantity) {
      alert("Please fill all fields!");
      return;
    }

    const stockToAdd = {
      id: Date.now(),
      productName: newStock.productName,
      actualPrice: Number(newStock.actualPrice),
      mrp: Number(newStock.mrp),
      quantity: Number(newStock.quantity),
      quantityLeft: Number(newStock.quantity),
    };

    fetch("/api/stock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(stockToAdd),
    }).then(() => {
      setStock((prev) => [...prev, stockToAdd]);
      setNewStock({ productName: "", actualPrice: "", mrp: "", quantity: "" });
    });
  }

  function handleEdit(item) {
    const productName = prompt("Product Name:", item.productName);
    const actualPrice = prompt("Actual Price:", item.actualPrice);
    const mrp = prompt("MRP:", item.mrp);
    const quantity = prompt("Quantity:", item.quantity);

    if (productName && actualPrice && mrp && quantity) {
      const updatedStock = {
        ...item,
        productName,
        actualPrice: Number(actualPrice),
        mrp: Number(mrp),
        quantity: Number(quantity),
        quantityLeft: Number(quantity), // optional: reset quantityLeft or keep previous logic
      };

      fetch("/api/stock", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedStock),
      }).then(() => {
        setStock((prev) => prev.map((s) => (s.id === item.id ? updatedStock : s)));
      });
    }
  }

  function handleDelete(id) {
    fetch("/api/stock", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    }).then(() => {
      setStock((prev) => prev.filter((s) => s.id !== id));
    });
  }

  const filteredStock = stock.filter((item) =>
    item.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedStock = [...filteredStock].sort((a, b) => {
    if (sortOption === "productName") return a.productName.localeCompare(b.productName);
    if (sortOption === "actualPrice") return a.actualPrice - b.actualPrice;
    if (sortOption === "mrp") return a.mrp - b.mrp;
    if (sortOption === "quantity") return a.quantity - b.quantity;
    if (sortOption === "quantityLeft") return a.quantityLeft - b.quantityLeft;
    return 0;
  });

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">Stock Management</h1>

      {/* Add new stock */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <input
          type="text"
          placeholder="Product Name"
          className="border p-2 rounded"
          value={newStock.productName}
          onChange={(e) => setNewStock({ ...newStock, productName: e.target.value })}
        />
        <input
          type="number"
          placeholder="Actual Price"
          className="border p-2 rounded"
          value={newStock.actualPrice}
          onChange={(e) => setNewStock({ ...newStock, actualPrice: e.target.value })}
        />
        <input
          type="number"
          placeholder="MRP"
          className="border p-2 rounded"
          value={newStock.mrp}
          onChange={(e) => setNewStock({ ...newStock, mrp: e.target.value })}
        />
        <input
          type="number"
          placeholder="Quantity"
          className="border p-2 rounded"
          value={newStock.quantity}
          onChange={(e) => setNewStock({ ...newStock, quantity: e.target.value })}
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Add
        </button>
      </div>

      {/* Search and Sort */}
      <div className="flex justify-between mb-4 flex-wrap">
        <input
          type="text"
          placeholder="Search by product name..."
          className="border p-2 rounded w-1/3"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="border p-2 rounded"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort by</option>
          <option value="productName">Product Name</option>
          <option value="actualPrice">Actual Price</option>
          <option value="mrp">MRP</option>
          <option value="quantity">Quantity</option>
          <option value="quantityLeft">Quantity Left</option>
        </select>
      </div>

      {/* Stock Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 bg-white shadow-lg rounded-lg">
          <thead className="bg-purple-400">
            <tr>
              <th className="px-4 py-2 border">S.No</th>
              <th className="px-4 py-2 border">Product Name</th>
              <th className="px-4 py-2 border">Actual Price (₹)</th>
              <th className="px-4 py-2 border">MRP (₹)</th>
              <th className="px-4 py-2 border">Quantity</th>
              <th className="px-4 py-2 border">Quantity Left</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedStock.map((item, index) => (
              <tr key={item.id} className="hover:bg-purple-100 transition-colors cursor-pointer">
                <td className="px-4 py-2 border text-center">{index + 1}</td>
                <td className="px-4 py-2 border">{item.productName}</td>
                <td className="px-4 py-2 border text-center">{item.actualPrice}</td>
                <td className="px-4 py-2 border text-center">{item.mrp}</td>
                <td className="px-4 py-2 border text-center">{item.quantity}</td>
                <td className="px-4 py-2 border text-center">{item.quantityLeft}</td>
                <td className="px-4 py-2 border text-center">
                  <button
                    onClick={() => handleEdit(item)}
                    className="px-2 py-1 bg-blue-500 text-white rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-2 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
