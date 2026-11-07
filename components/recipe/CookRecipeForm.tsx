"use client";

import { useState } from "react";
import type { Ingredient } from "@/types";

type Props = {
  onAdd: (ingredient: Ingredient) => void;
};

export default function CookRecipeForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleAdd = () => {
    const trimmedName = name.trim();
    const numericQuantity = Number(quantity);

    if (!trimmedName || numericQuantity <= 0) return;

    onAdd({
      name: trimmedName,
      quantity: numericQuantity,
    });

    setName("");
    setQuantity("");
  };

  return (
    <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_120px_auto]">
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="材料名"
        className="rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-slate-800 outline-none"
      />
      <input
        type="number"
        min={1}
        value={quantity}
        onChange={(event) => setQuantity(event.target.value)}
        placeholder="数量"
        className="rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-slate-800 outline-none"
      />
      <button
        type="button"
        onClick={handleAdd}
        disabled={!name.trim() || Number(quantity) <= 0}
        className="rounded-full bg-sky-500 px-5 py-2 font-bold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        追加
      </button>
    </div>
  );
}
