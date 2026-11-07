import { NextResponse } from "next/server";
import connectDB from "@/lib/db/connect";
import Food from "@/lib/db/models/Food";
import { withAuth } from "@/lib/auth/withAuth";

export const GET = withAuth(async (_request, _context, user) => {
  await connectDB();

  const foods = await Food.find({ userId: user.userId }).sort({ _id: -1 });

  return NextResponse.json({ foods });
});

export const POST = withAuth(async (request, _context, user) => {
  const body = await request.json();
  const { name, quantity } = body;

  if (typeof name !== "string" || !name.trim()) {
    return NextResponse.json({ message: "name is required" }, { status: 400 });
  }

  //   if (typeof quantity !== "number" || Number.isNaN(quantity) || quantity < 0) {
  if (typeof quantity !== "number" || quantity < 0) {
    return NextResponse.json(
      { message: "quantity must be a number >= 0" },
      { status: 400 },
    );
  }

  await connectDB();

  const food = await Food.create({
    userId: user.userId,
    name: name.trim(),
    quantity,
  });

  return NextResponse.json({ food }, { status: 201 });
});
