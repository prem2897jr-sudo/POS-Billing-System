// src/app/api/stationery/route.js
import { NextResponse } from "next/server";

// Temporary in-memory data
let stationery = [
  { id: 1, name: "Pen", price: 10, date: "2025-09-01" },
  { id: 2, name: "Notebook", price: 50, date: "2025-09-01" },
];

// GET - fetch all
export async function GET() {
  return NextResponse.json(stationery);
}
export async function POST(req) {
  const newStationery = await req.json();
  stationery.push(newStationery);
  return NextResponse.json(stationery);
}


export async function PUT(req) {
  const updatedstationery = await req.json();
 stationery = stationery.map((t) => (t.id === updatedstationery.id ? updatedstationery : t));
  return NextResponse.json(stationery);
}


export async function DELETE(req) {
  const { id } = await req.json();
 stationery = stationery.filter((t) => t.id !== id);
  return NextResponse.json(stationery);
}
