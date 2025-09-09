// src/app/api/toys/route.js
import { NextResponse } from "next/server";


let toys = [
  { id: 1, name: "Car Toy", price: 200, date: "2025-09-01" },
  { id: 2, name: "Lego Set", price: 500, date: "2025-09-01" },
  {id: 3, name: "Doll", price: 300, date: "2025-09-01" },
];


export async function GET() {
  return NextResponse.json(toys);
}


export async function POST(req) {
  const newToy = await req.json();
  toys.push(newToy);
  return NextResponse.json(toys);
}


export async function PUT(req) {
  const updatedToy = await req.json();
  toys = toys.map((t) => (t.id === updatedToy.id ? updatedToy : t));
  return NextResponse.json(toys);
}


export async function DELETE(req) {
  const { id } = await req.json();
  toys = toys.filter((t) => t.id !== id);
  return NextResponse.json(toys);
}
