"use client";
import React, { useEffect, useState } from "react";

export default function BooksPage() {
  const [books, setbooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [newBook, setNewBook] = useState({ name: "", price: "", date: "" });

  useEffect(() => {
    fetch("/api/books")
      .then((res) => res.json())
      .then((data) => setbooks(data));
  }, []);

  function handleAdd() {
    if (!newBook.name || !newBook.price || !newBook.date) {
      alert("Please fill all fields!");
      return;
    }

    const booksToAdd = { 
      id: Date.now(), 
      name: newBook.name,
      price: Number(newBook.price),
      date: newBook.date 
    };

    fetch("/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(booksToAdd),
    }).then(() => {
      setbooks((prev) => [...prev, booksToAdd]);
      setNewbooks({ name: "", price: "", date: "" }); 
    });
  }

  function handleEdit(item) {
    const newName = prompt("Enter new name:", item.name);
    const newPrice = prompt("Enter new price:", item.price);
    const newDate = prompt("Enter new date (YYYY-MM-DD):", item.date);

    if (newName && newPrice && newDate) {
      const updatedbooks = { ...item, name: newName, price: Number(newPrice), date: newDate };

      fetch("/api/books", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedbooks),
      }).then(() => {
        setbooks((prev) => prev.map((s) => (s.id === item.id ? updatedbooks : s)));
      });
    }
  }

  function handleDelete(id) {
    fetch("/api/books", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    }).then(() => {
      setbooks((prev) => prev.filter((s) => s.id !== id));
    });
  }
 
  const filteredbooks = books.filter((book) =>
    book.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  
  const sortedbooks = [...filteredbooks].sort((a, b) => {
    if (sortOption === "price") return a.price - b.price;
    if (sortOption === "date") return new Date(a.date) - new Date(b.date);
    if (sortOption === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">Book List</h1>

       <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Book name"
          className="border p-2 rounded"
          value={newBook.name}
          onChange={(e) => setNewBook({ ...newBook, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          className="border p-2 rounded"
          value={newBook.price}
          onChange={(e) => setNewBook({ ...newBook, price: e.target.value })}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={newBook.date}
          onChange={(e) => setNewBook({ ...newBook, date: e.target.value })}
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
            {sortedbooks.map((book, index) => (
              <tr
                key={book.id}
                className="hover:bg-purple-100 transition-colors cursor-pointer"
              >
                <td className="px-4 py-2 border text-center">{index + 1}</td>
                <td className="px-4 py-2 border">{book.name}</td>
                <td className="px-4 py-2 border text-center">{book.price}</td>
                <td className="px-4 py-2 border text-center">{book.date}</td>
                <td className="px-4 py-2 border text-center">
                  <button
                    onClick={() => handleEdit(book)}
                    className="px-2 py-1 bg-blue-500 text-white rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book.id)}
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
