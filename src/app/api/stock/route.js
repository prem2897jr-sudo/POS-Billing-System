import { NextResponse } from "next/server";

let stock = [];

export async function GET() {
  return NextResponse.json(stock);
}

export async function POST(request) {
  const newStock = await request.json();
  stock.push(newStock);
  return NextResponse.json({ message: "Stock added successfully" });
}

export async function PUT(request) {
  const updatedStock = await request.json();
  stock = stock.map((item) => (item.id === updatedStock.id ? updatedStock : item));
  return NextResponse.json({ message: "Stock updated successfully" });
}

export async function DELETE(request) {
  const { id } = await request.json();
  stock = stock.filter((item) => item.id !== id);
  return NextResponse.json({ message: "Stock deleted successfully" });
}
