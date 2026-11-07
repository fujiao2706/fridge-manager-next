import { NextResponse } from "next/server";
import connectDB from "@/lib/db/connect";
import Food from "@/lib/db/models/Food";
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

export const POST = withAuth(async (request, _context, user) => {
  const body = await request.json();
  const { ingredients } = body;

  if (!isValidIngredients(ingredients)) {
    return NextResponse.json(
      {
        message:
          "ingredients must be a non-empty array of {name, quantity > 0}",
      },
      { status: 400 },
    );
  }
  await connectDB();

  const foodsToUpdata = [];

  for (const ingredient of ingredients) {
    const name = ingredient.name.trim();
    const food = await Food.findOne({
      name,
      userId: user.userId,
    });

    if (!food) {
      return NextResponse.json(
        { message: `${name}が見つかりません` },
        { status: 404 },
      );
    }

    if (food.quantity < ingredient.quantity) {
      return NextResponse.json(
        { message: `${name}の数量が不足しています` },
        { status: 400 },
      );
    }

    foodsToUpdata.push({ food, ingredient });
  }

  for (const { food, ingredient } of foodsToUpdata) {
    food.quantity -= ingredient.quantity;
    await food.save();
  }
  return NextResponse.json({ message: "調理完了" });
});
