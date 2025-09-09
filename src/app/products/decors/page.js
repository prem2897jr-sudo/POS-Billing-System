"use client";
import React, { useEffect, useState } from "react";

export default function DecorsPage() {
  const [decors, setdecor] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [newDecors, setNewDecors] = useState({ name: "", price: "", date: "" });

  useEffect(() => {
    fetch("/api/decors")
      .then((res) => res.json())
      .then((data) => setdecor(data));
  }, []);

    function handleAdd() {
    if (!newDecors.name || !newDecors.price || !newDecors.date) {
      alert("Please fill all fields!");
      return;
    }

    const decorsToAdd = { 
      id: Date.now(), 
      name: newDecors.name,
      price: Number(newDecors.price),
      date: newDecors.date 
    };

    fetch("/api/decors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(decorsToAdd),
    }).then(() => {
      setdecor((prev) => [...prev, decorsToAdd]);
      setNewDecors({ name: "", price: "", date: "" }); 
    });
  }

  function handleEdit(item) {
    const newName = prompt("Enter new name:", item.name);
    const newPrice = prompt("Enter new price:", item.price);
    const newDate = prompt("Enter new date (YYYY-MM-DD):", item.date);

    if (newName && newPrice && newDate) {
      const updateddecors = { ...item, name: newName, price: Number(newPrice), date: newDate };

      fetch("/api/decors", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateddecors),
      }).then(() => {
        setdecor((prev) => prev.map((s) => (s.id === item.id ? updateddecors : s)));
      });
    }
  }

  function handleDelete(id) {
    fetch("/api/decors", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    }).then(() => {
      setdecor((prev) => prev.filter((s) => s.id !== id));
    });
  }

  
  const filtereddecors = decors.filter((decor) =>
    decor.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

 
  const sorteddecors = [...filtereddecors].sort((a, b) => {
    if (sortOption === "price") return a.price - b.price;
    if (sortOption === "date") return new Date(a.date) - new Date(b.date);
    if (sortOption === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">Decor List</h1>

       <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Stationery name"
          className="border p-2 rounded"
          value={newDecors.name}
          onChange={(e) => setNewDecors({ ...newDecors, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          className="border p-2 rounded"
          value={newDecors.price}
          onChange={(e) => setNewDecors({ ...newDecors, price: e.target.value })}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={newDecors.date}
          onChange={(e) => setNewDecors({ ...newDecors, date: e.target.value })}
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Add
        </button>
      </div>


  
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
            {sorteddecors.map((decor, index) => (
              <tr
                key={decor.id}
                className="hover:bg-purple-100 transition-colors cursor-pointer"
              >
                <td className="px-4 py-2 border text-center">{index + 1}</td>
                <td className="px-4 py-2 border">{decor.name}</td>
                <td className="px-4 py-2 border text-center">{decor.price}</td>
                <td className="px-4 py-2 border text-center">{decor.date}</td>
                <td className="px-4 py-2 border text-center">
                  <button
                    onClick={() => handleEdit(decor)}
                    className="px-2 py-1 bg-blue-500 text-white rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(decor.id)}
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
