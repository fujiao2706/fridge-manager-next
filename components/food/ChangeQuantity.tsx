"use client";

import { useState } from "react";
import { fetchWithAuth } from "@/lib/api/client";
import type { Food } from "@/types";

type ChangeQuantityProps = {
  food: Pick<Food, "_id" | "quantity">;
};

export default function ChangeQuantity({ food }: ChangeQuantityProps) {
  const [quantity, setQuantity] = useState(food.quantity);

  const updateQuantity = async (amount: number) => {
    const previousQuantity = quantity;
    const newQuantity = quantity + amount;
    if (newQuantity < 0) return;

    setQuantity(newQuantity);

    try {
      const res = await fetchWithAuth(`/foods/${food._id}`, {
        method: "PUT",
        body: JSON.stringify({ quantity: newQuantity }),
      });

      if (!res.ok) throw new Error("更新に失敗しました");
    } catch (error) {
      console.error(error);
      setQuantity(previousQuantity);
    }
  };

  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={() => void updateQuantity(-1)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-700 backdrop-blur-sm transition hover:bg-white"
      >
        <i className="fa-solid fa-minus text-sm" />
      </button>
      <span className="min-w-11 rounded-full border border-sky-200/70 bg-sky-100/70 px-3 py-1 text-center text-base font-bold text-sky-800 backdrop-blur-sm">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => void updateQuantity(1)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-700 backdrop-blur-sm transition hover:bg-white"
      >
        <i className="fa-solid fa-plus text-sm" />
      </button>
    </div>
  );
}
