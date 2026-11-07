"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import CookRecipeForm from "./CookRecipeForm";
import { fetchWithAuth } from "@/lib/api/client";
import type { Ingredient, Recipe } from "@/types";

type RecipeResponse = {
  recipe?: Recipe;
  message?: string;
};

type CookResponse = {
  message?: string;
};

export default function CookRecipe() {
  const { id } = useParams<{ id: string }>();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCooking, setIsCooking] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setIsLoading(true);

        const res = await fetchWithAuth(`/recipes/${id}`);
        const data = (await res.json()) as RecipeResponse;

        if (!res.ok || !data.recipe) {
          toast.error(data.message ?? "レシピの取得に失敗しました");
          return;
        }

        setRecipe(data.recipe);
        setIngredients(data.recipe.ingredients);
      } catch (error) {
        console.error("レシピの取得に失敗しました", error);
        toast.error("レシピの取得に失敗しました");
      } finally {
        setIsLoading(false);
      }
    };

    void fetchRecipe();
  }, [id]);

  const handleAddIngredient = (ingredient: Ingredient) => {
    setIngredients((current) => [...current, ingredient]);
  };

  const handleCook = async () => {
    if (ingredients.length === 0) {
      toast.error("材料を1つ以上追加してください");
      return;
    }

    try {
      setIsCooking(true);

      const res = await fetchWithAuth("/cook", {
        method: "POST",
        body: JSON.stringify({ ingredients }),
      });

      const data = (await res.json()) as CookResponse;

      if (!res.ok) {
        toast.error(data.message ?? "調理に失敗しました");
        return;
      }

      toast.success(data.message ?? "調理完了");
    } catch (error) {
      console.error("調理に失敗しました", error);
      toast.error("調理に失敗しました");
    } finally {
      setIsCooking(false);
    }
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-2xl px-4">
      <div className="rounded-2xl border border-white/40 bg-white/55 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.10)] backdrop-blur-md">
        <Link
          href="/recipes"
          aria-label="レシピ一覧に戻る"
          className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-700 transition hover:bg-white"
        >
          <i className="fa-solid fa-angle-left" />
        </Link>
        {isLoading ? (
          <p className="text-center text-slate-600">読み込み中...</p>
        ) : recipe ? (
          <>
            <h2 className="mb-6 text-center text-2xl font-bold text-slate-800">
              {recipe.recipeName}
            </h2>
            <CookRecipeForm onAdd={handleAddIngredient} />
            <ul className="mb-6 flex flex-col gap-2">
              {ingredients.map((ingredient, index) => (
                <li
                  key={`${ingredient.name}-${index}`}
                  className="rounded-lg bg-white/70 px-3 py-2 text-sm text-slate-700"
                >
                  {ingredient.name}：{ingredient.quantity}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => void handleCook()}
              disabled={isCooking || ingredients.length === 0}
              className="w-full rounded-full border border-emerald-300/70 bg-emerald-500/90 py-2 font-bold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isCooking ? "調理中..." : "調理する"}
            </button>
          </>
        ) : (
          <p className="text-center text-slate-600">
            レシピを表示できませんでした
          </p>
        )}
      </div>
    </div>
  );
}
