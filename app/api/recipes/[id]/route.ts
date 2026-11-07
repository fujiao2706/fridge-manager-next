import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db/connect";
import Recipe from "@/lib/db/models/Recipe";
import { withAuth } from "@/lib/auth/withAuth";

export const GET = withAuth(async (_request, context, user) => {
  const { id } = await context.params;

  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid id" }, { status: 400 });
  }

  await connectDB();

  const recipe = await Recipe.findOne({
    _id: id,
    userId: user.userId,
  });

  if (!recipe) {
    return NextResponse.json({ message: "見つかりません" }, { status: 404 });
  }

  return NextResponse.json({ recipe });
});

export const DELETE = withAuth(async (_request, context, user) => {
  const { id } = await context.params;

  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid id" }, { status: 400 });
  }

  await connectDB();

  const recipe = await Recipe.findOneAndDelete({
    _id: id,
    userId: user.userId,
  });

  if (!recipe) {
    return NextResponse.json(
      { message: "レシピが見つかりません" },
      { status: 404 },
    );
  }

  return NextResponse.json({ message: "削除しました" });
});
