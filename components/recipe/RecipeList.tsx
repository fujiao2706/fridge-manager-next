"use client";

import { useRouter } from "next/navigation";
import { useRecipes } from "@/hooks/useRecipes";
import Trash from "../ui/Trash";
import PlusButton from "../ui/PlusButton";

export default function RecipeList() {
  const { recipes, isLoading, fetchRecipes } = useRecipes();
  const router = useRouter();

  if (isLoading) {
    return <p className="p-4 text-center text-slate-600">読み込み中...</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-3 p-4 pb-24 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {recipes.length === 0 && (
        <p className="col-span-full text-center text-slate-600">
          レシピは0件です
        </p>
      )}
      {recipes.map((recipe) => (
        <div
          key={recipe._id}
          className="group flex flex-col gap-4 rounded-2xl border border-white/40 bg-white/55 px-4 py-4 shadow-[0_8px_30px_rgb(0,0,0,0.10)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/65 hover:shadow-[0_16px_40px_rgb(0,0,0,0.16)]"
        >
          <div className="flex items-start justify-between gap-3">
            <h2 className="line-clamp-2 min-w-0 flex-1 text-center text-lg font-semibold leading-snug tracking-wide text-slate-800 drop-shadow-sm">
              {recipe.recipeName}
            </h2>
            <div className="shrink-0 pt-0.5">
              <Trash
                id={recipe._id}
                endpoint="recipes"
                refetch={() => void fetchRecipes()}
              />
            </div>
          </div>
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => router.push(`/recipes/${recipe._id}`)}
              className="rounded-full border border-emerald-200/80 bg-emerald-100/80 px-6 py-2 text-sm font-bold text-emerald-700 backdrop-blur-sm transition hover:bg-emerald-200/80 sm:px-8 sm:text-base"
            >
              作る
            </button>
          </div>
        </div>
      ))}
      <PlusButton path="/recipes/add" />
    </div>
  );
}
