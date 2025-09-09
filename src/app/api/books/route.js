import { NextResponse } from "next/server";

let books = [
  { id: 1, name: "Moral stories", price: 230, date: "2025-09-01" },
  { id: 2, name: "Bed Time stories", price: 120, date: "2025-09-01" },
];

export async function GET() {
  return NextResponse.json(books);
}

export async function POST(req) {
  const newbooks = await req.json();
  books.push(newbooks);
  return NextResponse.json(books);
}


export async function PUT(req) {
  const updatedbooks = await req.json();
books = books.map((t) => (t.id === updatedbooks.id ? updatedbooks : t));
  return NextResponse.json(books);
}


export async function DELETE(req) {
  const { id } = await req.json();
books = books.filter((t) => t.id !== id);
  return NextResponse.json(books);
}
