import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db/connect";
import Food from "@/lib/db/models/Food";
import { withAuth } from "@/lib/auth/withAuth";

export const PUT = withAuth(async (request, context, user) => {
  const { id } = await context.params;

  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid id" }, { status: 400 });
  }

  const body = await request.json();
  const updates: { name?: string; quantity?: number } = {};

  if (body.name !== undefined) {
    if (typeof body.name !== "string" || !body.name.trim()) {
      return NextResponse.json({ message: "Invalid name" }, { status: 400 });
    }
    updates.name = body.name.trim();
  }

  if (body.quantity !== undefined) {
    if (
      typeof body.quantity !== "number" ||
      Number.isNaN(body.quantity) ||
      body.quantity < 0
    ) {
      return NextResponse.json(
        { message: "quantity must be a number >= 0" },
        { status: 400 },
      );
    }
    updates.quantity = body.quantity;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { message: "No fields to update" },
      { status: 400 },
    );
  }

  await connectDB();

  const food = await Food.findOneAndUpdate(
    { _id: id, userId: user.userId },
    updates,
    { new: true },
  );

  if (!food) {
    return NextResponse.json({ message: "Food not found" }, { status: 404 });
  }

  return NextResponse.json({ food });
});

export const DELETE = withAuth(async (_request, isContext, user) => {
  const { id } = await isContext.params;

  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid id" }, { status: 400 });
  }

  await connectDB();

  const food = await Food.findOneAndDelete({
    _id: id,
    userId: user.userId,
  });

  if (!food) {
    return NextResponse.json({ message: "Food not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Deleted" });
});
