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
    let active = true;

    fetchWithAuth("/recipes")
      .then(async (response) => {
        const data = (await response.json()) as RecipesResponse;

        if (active && response.ok) {
          setRecipes(data.recipes ?? []);
        }
      })
      .catch(() => {
        if (active) setRecipes([]);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { recipes, isLoading, fetchRecipes };
}
