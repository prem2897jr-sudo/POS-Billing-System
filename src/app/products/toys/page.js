"use client";
import React, { useEffect, useState } from "react";

export default function ToysPage() {
  const [toys, setToys] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");

   const [newToy, setNewToy] = useState({ name: "", price: "", date: "" });

  useEffect(() => {
    fetch("/api/toys")
      .then((res) => res.json())
      .then((data) => setToys(data));
  }, []);


  
  function handleAdd() {
    if (!newToy.name || !newToy.price || !newToy.date) {
      alert("Please fill all fields!");
      return;
    }

    const toyToAdd = { 
      id: Date.now(), 
      name: newToy.name,
      price: Number(newToy.price),
      date: newToy.date 
    };

    fetch("/api/toys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(toyToAdd),
    }).then(() => {
      setToys((prev) => [...prev, toyToAdd]);
      setNewToy({ name: "", price: "", date: "" }); 
    });
  }

 function handleEdit(toy) {
  const newName = prompt("Enter new name:", toy.name);
  const newPrice = prompt("Enter new price:", toy.price);
  const newDate = prompt("Enter new date (YYYY-MM-DD):", toy.date);

  if (newName && newPrice && newDate) {
    const updatedToy = { ...toy, name: newName, price: Number(newPrice), date: newDate };

    fetch("/api/toys", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedToy),
    }).then(() => {
      setToys((prev) => prev.map((t) => (t.id === toy.id ? updatedToy : t)));
    });
  }
}

function handleDelete(id) {
  fetch("/api/toys", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  }).then(() => {
    setToys((prev) => prev.filter((t) => t.id !== id));
  });
}




  const filteredToys = toys.filter((toy) =>
    toy.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const sortedToys = [...filteredToys].sort((a, b) => {
    if (sortOption === "price") return a.price - b.price;
    if (sortOption === "date") return new Date(a.date) - new Date(b.date);
    if (sortOption === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">Toys List</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Toy name"
          className="border p-2 rounded"
          value={newToy.name}
          onChange={(e) => setNewToy({ ...newToy, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          className="border p-2 rounded"
          value={newToy.price}
          onChange={(e) => setNewToy({ ...newToy, price: e.target.value })}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={newToy.date}
          onChange={(e) => setNewToy({ ...newToy, date: e.target.value })}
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
            {sortedToys.map((toy, index) => (
              <tr
                key={toy.id}
                className="hover:bg-purple-100 transition-colors cursor-pointer"
              >
                <td className="px-4 py-2 border text-center">{index + 1}</td>
                <td className="px-4 py-2 border">{toy.name}</td>
                <td className="px-4 py-2 border text-center">{toy.price}</td>
                <td className="px-4 py-2 border text-center">{toy.date}</td>
                <td className="px-4 py-2 border text-center">
                  <button
                    onClick={() => handleEdit(toy)}
                    className="px-2 py-1 bg-blue-500 text-white rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(toy.id)}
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
