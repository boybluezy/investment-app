import { connectDB } from "@/lib/mongodb";
import Investment from "@/models/Investment";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  await connectDB();
  const data = await req.json();
  const investment = await Investment.create(data);
  return NextResponse.json(investment);
}

export async function GET() {
  await connectDB();
  const investments = await Investment.find();
  return NextResponse.json(investments);
}