import { NextResponse } from "next/server";
import connectDB from "@/lib/db/connect";
import Recipe from "@/lib/db/models/Recipe";
import { withAuth } from "@/lib/auth/withAuth";

function isValidIngredients(
  ingredients: unknown,
): ingredients is { name: string; quantity: number }[] {
  if (!Array.isArray(ingredients) || ingredients.length === 0) {
    return false;
  }

  return ingredients.every(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof item.name === "string" &&
      item.name.trim() !== "" &&
      typeof item.quantity === "number" &&
      !Number.isNaN(item.quantity) &&
      item.quantity > 0,
  );
}

export const GET = withAuth(async (_request, _context, user) => {
  await connectDB();

  const recipes = await Recipe.find({ userId: user.userId }).sort({
    _id: -1,
  });

  return NextResponse.json({ recipes });
});

export const POST = withAuth(async (request, _context, user) => {
  const body = await request.json();
  const { recipeName, ingredients } = body;

  if (typeof recipeName !== "string" || !recipeName.trim()) {
    return NextResponse.json(
      { message: "recipeName is required" },
      { status: 400 },
    );
  }

  if (!isValidIngredients(ingredients)) {
    return NextResponse.json(
      {
        message:
          "ingredients must be a non-empty array of { name, quantity >= 0}",
      },
      { status: 400 },
    );
  }

  await connectDB();

  const recipe = await Recipe.create({
    userId: user.userId,
    recipeName: recipeName.trim(),
    ingredients: ingredients.map((item) => ({
      name: item.name.trim(),
      quantity: item.quantity,
    })),
  });
  return NextResponse.json({ recipe }, { status: 201 });
});
