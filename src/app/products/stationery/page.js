"use client";
import React, { useEffect, useState } from "react";

export default function StationeryPage() {
  const [stationery, setStationery] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [newStationery, setNewStationery] = useState({ name: "", price: "", date: "" });

  useEffect(() => {
    fetch("/api/stationery")
      .then((res) => res.json())
      .then((data) => setStationery(data));
  }, []);

  function handleAdd() {
    if (!newStationery.name || !newStationery.price || !newStationery.date) {
      alert("Please fill all fields!");
      return;
    }

    const stationeryToAdd = { 
      id: Date.now(), 
      name: newStationery.name,
      price: Number(newStationery.price),
      date: newStationery.date 
    };

    fetch("/api/stationery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(stationeryToAdd),
    }).then(() => {
      setStationery((prev) => [...prev, stationeryToAdd]);
      setNewStationery({ name: "", price: "", date: "" }); 
    });
  }

  function handleEdit(item) {
    const newName = prompt("Enter new name:", item.name);
    const newPrice = prompt("Enter new price:", item.price);
    const newDate = prompt("Enter new date (YYYY-MM-DD):", item.date);

    if (newName && newPrice && newDate) {
      const updatedStationery = { ...item, name: newName, price: Number(newPrice), date: newDate };

      fetch("/api/stationery", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedStationery),
      }).then(() => {
        setStationery((prev) => prev.map((s) => (s.id === item.id ? updatedStationery : s)));
      });
    }
  }

  function handleDelete(id) {
    fetch("/api/stationery", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    }).then(() => {
      setStationery((prev) => prev.filter((s) => s.id !== id));
    });
  }

  const filteredStationery = stationery.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedStationery = [...filteredStationery].sort((a, b) => {
    if (sortOption === "price") return a.price - b.price;
    if (sortOption === "date") return new Date(a.date) - new Date(b.date);
    if (sortOption === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">Stationery List</h1>

      {/* Add new stationery */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Stationery name"
          className="border p-2 rounded"
          value={newStationery.name}
          onChange={(e) => setNewStationery({ ...newStationery, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          className="border p-2 rounded"
          value={newStationery.price}
          onChange={(e) => setNewStationery({ ...newStationery, price: e.target.value })}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={newStationery.date}
          onChange={(e) => setNewStationery({ ...newStationery, date: e.target.value })}
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Add
        </button>
      </div>

      {/* Search and sort */}
      <div className="flex justify-between mb-4">
        <input
          type="text"
          placeholder="Search by name..."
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
          <option value="price">Price</option>
          <option value="date">Date</option>
          <option value="name">Alphabet</option>
        </select>
      </div>

      {/* Stationery table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 bg-white shadow-lg rounded-lg">
          <thead className="bg-purple-400">
            <tr>
              <th className="px-4 py-2 border">S.No</th>
              <th className="px-4 py-2 border">Product Name</th>
              <th className="px-4 py-2 border">Price (₹)</th>
              <th className="px-4 py-2 border">Date of Purchase</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedStationery.map((item, index) => (
              <tr
                key={item.id}
                className="hover:bg-purple-100 transition-colors cursor-pointer"
              >
                <td className="px-4 py-2 border text-center">{index + 1}</td>
                <td className="px-4 py-2 border">{item.name}</td>
                <td className="px-4 py-2 border text-center">{item.price}</td>
                <td className="px-4 py-2 border text-center">{item.date}</td>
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
