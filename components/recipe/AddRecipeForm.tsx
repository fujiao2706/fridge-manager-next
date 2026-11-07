"use client";
import { SubmitEvent, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { fetchWithAuth } from "@/lib/api/client";
import type { Ingredient } from "@/types";

type RecipeResponse = {
  message?: string;
};

export default function AddRecipeForm() {
  const [recipeName, setRecipeName] = useState("");
  const [ingredientsName, setIngredientsName] = useState("");
  const [ingredientsQuantity, setIngredientsQuantity] = useState("");
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const router = useRouter();

  const handleAddIngredient = () => {
    const name = ingredientsName.trim();
    const quantity = Number(ingredientsQuantity);

    if (!name || quantity <= 0) return;

    setIngredients((current) => [
      ...current,
      {
        name,
        quantity,
      },
    ]);

    setIngredientsName("");
    setIngredientsQuantity("");
  };

  const handleRemoveIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (ingredients.length === 0) {
      toast.error("食材を1つ以上追加してください");
      return;
    }

    try {
      const res = await fetchWithAuth("/recipes", {
        method: "POST",
        body: JSON.stringify({ recipeName, ingredients }),
      });

      const data = (await res.json()) as RecipeResponse;

      if (!res.ok) {
        toast.error(data.message ?? "レシピの追加に失敗しました");
        return;
      }

      toast.success("レシピを追加しました");
      router.push("/recipes");
    } catch (error) {
      console.error("レシピの追加に失敗しました", error);
      toast.error("レシピの追加に失敗しました");
    }
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-2xl px-4">
      <div className="rounded-2xl border border-white/40 bg-white/55 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.10)] backdrop-blur-md">
        <Link
          href="/recipes"
          className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-700 transition hover:bg-white"
          aria-label="戻る"
        >
          <i className="fa-solid fa-angle-left" />
        </Link>
        <h2 className="mb-6 text-center text-2xl font-bold tracking-wide text-slate-800">
          料理を追加
        </h2>
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <label
              htmlFor="recipeName"
              className="text-sm font-medium text-slate-700"
            >
              料理名
            </label>
            <input
              id="recipeName"
              type="text"
              value={recipeName}
              onChange={(e) => setRecipeName(e.target.value)}
              className="rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-slate-800 outline-none backdrop-blur-sm transition focus:border-sky-300 focus:ring-2 focus:ring-sky-200/60"
              placeholder="例: カレー"
              autoComplete="off"
              required
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_120px]">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="ingredientsName"
                className="text-sm font-medium text-slate-700"
              >
                食材
              </label>
              <input
                id="ingredientsName"
                type="text"
                value={ingredientsName}
                onChange={(e) => setIngredientsName(e.target.value)}
                className="rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-slate-800 outline-none backdrop-blur-sm transition focus:border-sky-300 focus:ring-2 focus:ring-sky-200/60"
                placeholder="例: たまねぎ"
                autoComplete="off"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="ingredientsQuantity"
                className="text-sm font-medium text-slate-700"
              >
                数量
              </label>
              <input
                id="ingredientsQuantity"
                type="number"
                value={ingredientsQuantity}
                onChange={(e) => setIngredientsQuantity(e.target.value)}
                className="rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-slate-800 outline-none backdrop-blur-sm transition focus:border-sky-300 focus:ring-2 focus:ring-sky-200/60"
                placeholder="1"
                autoComplete="off"
                min={1}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={handleAddIngredient}
            disabled={
              !ingredientsName.trim() || Number(ingredientsQuantity) <= 0
            }
            className="rounded-full border border-slate-200/80 bg-slate-100/80 py-2 font-semibold text-slate-700 transition hover:bg-slate-200/80"
          >
            食材を追加
          </button>
          {ingredients.length > 0 && (
            <div className="rounded-xl border border-white/60 bg-white/60 p-4 backdrop-blur-sm">
              <p className="mb-2 text-sm font-semibold text-slate-700">
                追加済み食材
              </p>
              <ul className="flex flex-col gap-2">
                {ingredients.map((item, index) => (
                  <li
                    key={`${item.name}-${index}`}
                    className="flex items-center justify-between rounded-lg bg-white/70 px-3 py-2"
                  >
                    <span className="text-sm text-slate-700">
                      {item.name} : {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveIngredient(index)}
                      className="rounded-full border border-rose-100/80 bg-white/70 px-3 py-1 text-xs text-rose-500 transition hover:bg-rose-50 hover:text-rose-600"
                    >
                      削除
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <button
            type="submit"
            disabled={ingredients.length === 0 || !recipeName.trim()}
            className="rounded-full border border-sky-300/70 bg-sky-500/90 py-2 font-bold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            登録する
          </button>
        </form>
      </div>
    </div>
  );
}
