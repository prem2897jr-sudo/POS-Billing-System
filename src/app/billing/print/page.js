"use client";

import React, { useEffect, useState } from "react";

export default function PrintReceiptPage() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("billingRows");
    if (stored) {
      setRows(JSON.parse(stored));
    } else {
      setRows([
        { id: 1, productName: "Gum", amount: 5, quantity: 3 },
        { id: 2, productName: "Pen", amount: 10, quantity: 2 },
      ]);
    }
  }, []);

  const totalAmount = rows.reduce(
    (sum, row) => sum + row.amount * row.quantity,
    0
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="print-area" className="p-4 w-full max-w-2xl mx-auto bg-white shadow-lg">
     
      <div className="flex justify-between items-center mb-4">
        <div className="text-sm">Date: {new Date().toLocaleDateString()}</div>
        <div className="text-center flex flex-col items-center">
          <img src="/doodle-logo.png" alt="Shop Logo" className="w-40 h-auto mb-1" />
          <h1 className="text-xl font-bold">DOOODLE SHOP</h1>
        </div>
        <div className="w-20" />
      </div>

      <table className="w-full border border-gray-800 border-collapse">
        <thead>
          <tr>
            <th className="border px-2 py-1 text-center">S.No</th>
            <th className="border px-2 py-1 text-left">Product</th>
            <th className="border px-2 py-1 text-center">Quantity</th>
            <th className="border px-2 py-1 text-right">Total (₹)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={row.id}>
              <td className="border px-2 py-1 text-center">{idx + 1}</td>
              <td className="border px-2 py-1 text-left">{row.productName}</td>
              <td className="border px-2 py-1 text-center">{row.quantity}</td>
              <td className="border px-2 py-1 text-right">
                ₹{row.amount * row.quantity}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      
      <div className="mt-4 text-right font-bold text-lg">
        Total Amount: ₹{totalAmount}
      </div>

   
      <div className="mt-4 flex justify-center">
        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-yellow-500 text-white rounded"
        >
          Print Receipt
        </button>
      </div>

      <style jsx>{`
        @media print {
          body * {
            visibility: hidden;
            margin: 0;
            padding: 0;
          }
          #print-area, #print-area * {
            visibility: visible;
          }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 0;
          }
          button {
            display: none;
          }
          table {
            page-break-inside: avoid;
            border-collapse: collapse;
          }
          th, td {
            padding: 2px 5px;
            border: 1px solid #000;
          }
          @page {
            size: auto;
            margin: 5mm;
          }
        }
      `}</style>
    </div>
  );
}
