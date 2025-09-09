"use client";

import React, { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

export default function BillingPage() {
  const router = useRouter();
  const [stock, setStock] = useState([]);
  const [rows, setRows] = useState([{ id: Date.now(), productName: "", amount: 0, quantity: 1 }]);
  const [suggestions, setSuggestions] = useState([]);
  const [activeRow, setActiveRow] = useState(null);

  useEffect(() => {
    fetch("/api/stock")
      .then((res) => res.json())
      .then((data) => setStock(data))
      .catch((err) => console.error("Error fetching stock:", err));
  }, []);

  const handleChange = (id, value) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, productName: value } : row))
    );

    if (value) {
      const input = value.toLowerCase();
      const filtered = stock.filter(
        (p) =>
          p.productName?.toLowerCase().includes(input) ||
          p.productCode?.toLowerCase().includes(input)
      );
      setSuggestions(filtered);
      setActiveRow(id);
    } else {
      setSuggestions([]);
      setActiveRow(null);
    }
  };

  const handleSelectSuggestion = (id, product) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, productName: product.productName, amount: product.mrp, quantity: 1 }
          : row
      )
    );
    setSuggestions([]);
    setActiveRow(null);
  };

  const handleQuantityChange = (id, value) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, quantity: Number(value) } : row))
    );
  };

  const handleAddRow = () => {
    setRows((prev) => [...prev, { id: Date.now(), productName: "", amount: 0, quantity: 1 }]);
  };

  const handleRemoveRow = (id) => {
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  const totalAmount = rows.reduce((sum, row) => sum + row.amount * row.quantity, 0);

  // Save rows and navigate to print page
  const handlePrintReceipt = () => {
    localStorage.setItem("billingRows", JSON.stringify(rows));
    router.push("/billing/print");
  };

  const handleCompletePayment = () => {
    alert("Payment Completed!");
    router.push("/home");
  };

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">Billing</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 bg-white shadow-lg rounded-lg">
          <thead className="bg-purple-400">
            <tr>
              <th>S.No</th>
              <th>Product Name</th>
              <th>Amount (₹)</th>
              <th>Quantity</th>
              <th>Total (₹)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.id} className="relative hover:bg-purple-100 transition-colors">
                <td className="px-4 py-2 text-center">{index + 1}</td>
                <td className="px-4 py-2 relative"> 
  <input
    type="text"
    value={row.productName}
    onChange={(e) => handleChange(row.id, e.target.value)}
    className="border p-1 rounded w-full"
  />
  {activeRow === row.id && suggestions.length > 0 && (
    <ul className="absolute top-full left-0 z-50 w-full max-h-40 overflow-y-auto bg-white border shadow-lg">
      {suggestions.map((s) => (
        <li
          key={s.id}
          className="p-1 hover:bg-gray-200 cursor-pointer"
          onClick={() => handleSelectSuggestion(row.id, s)}
        >
          {s.productName} ({s.productCode})
        </li>
      ))}
    </ul>
  )}
</td>

                <td className="px-4 py-2 text-center">
                  <input
                    type="number"
                    value={row.amount}
                    readOnly
                    className="border p-1 w-full text-center bg-gray-100"
                  />
                </td>
                <td className="px-4 py-2 text-center">
                  <input
                    type="number"
                    value={row.quantity}
                    onChange={(e) => handleQuantityChange(row.id, e.target.value)}
                    className="border p-1 w-full text-center"
                  />
                </td>
                <td className="px-4 py-2 text-center font-bold">₹{row.amount * row.quantity}</td>
                <td className="px-4 py-2 text-center">
                  <button
                    onClick={() => handleRemoveRow(row.id)}
                    className="px-2 py-1 bg-red-500 text-white rounded"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex gap-4">
        <button onClick={handleAddRow} className="px-4 py-2 bg-green-500 text-white rounded">
          Add Product
        </button>
        <button
          onClick={handlePrintReceipt}
          className="px-4 py-2 bg-yellow-500 text-white rounded"
        >
          Print Receipt
        </button>
        <button
          onClick={handleCompletePayment}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Complete Payment
        </button>
      </div>

      <div className="mt-4 text-right font-bold text-lg">Total Amount: ₹{totalAmount}</div>
    </div>
  );
}
