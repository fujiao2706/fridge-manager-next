"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchWithAuth } from "@/lib/api/client";
import type { Food } from "@/types";

type FoodsResponse = {
  foods?: Food[];
};

export function useFoods() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchFoods = useCallback(async () => {
    const response = await fetchWithAuth("/foods");
    const data = (await response.json()) as FoodsResponse;

    if (!response.ok) {
      throw new Error("食材の取得に失敗しました");
    }

    setFoods(data.foods ?? []);
  }, []);

  useEffect(() => {
    let active = true;

    fetchWithAuth("/foods")
      .then(async (response) => {
        const data = (await response.json()) as FoodsResponse;

        if (active && response.ok) {
          setFoods(data.foods ?? []);
        }
      })
      .catch(() => {
        if (active) setFoods([]);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { foods, isLoading, fetchFoods };
}
