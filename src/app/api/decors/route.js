import { NextResponse } from "next/server";

let decors= [
  { id: 1, name: "Birthday Backdrop", price: 70, date: "2025-09-01" },
  { id: 2, name: "Garland Set", price: 240, date: "2025-09-01" },
];

export async function GET() {
  return NextResponse.json(decors);
}
export async function POST(req) {
  const newdecors = await req.json();
  decors.push(newdecors);
  return NextResponse.json(decors);
}


export async function PUT(req) {
  const updateddecors= await req.json();
 decors = decors.map((t) => (t.id === updateddecors.id ? updateddecors : t));
  return NextResponse.json(decors);
}


export async function DELETE(req) {
  const { id } = await req.json();
 decors = decors.filter((t) => t.id !== id);
  return NextResponse.json(decors);
}
