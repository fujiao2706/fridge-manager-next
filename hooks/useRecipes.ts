"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchWithAuth } from "@/lib/api/client";
import type { Recipe } from "@/types";

type RecipesResponse = {
  recipes?: Recipe[];
};

export function useRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRecipes = useCallback(async () => {
    const response = await fetchWithAuth("/recipes");
    const data = (await response.json()) as RecipesResponse;

    if (!response.ok) {
      throw new Error("レシピの取得に失敗しました");
    }

    setRecipes(data.recipes ?? []);
  }, []);

  useEffect(() => {
    fetchWithAuth("/recipes")
      .then(async (response) => {
        const data = (await response.json()) as RecipesResponse;

        if (response.ok) {
          setRecipes(data.recipes ?? []);
        }
      })
      .catch(() => {
        setRecipes([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return { recipes, isLoading, fetchRecipes };
}
