"use client";

import { SubmitEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { fetchWithAuth } from "@/lib/api/client";
import { Food } from "@/types";
import toast from "react-hot-toast";

type FoodsResponse = {
  foods?: Food[];
  message?: string;
};

export default function AddFoodForm() {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const normalizedName = name.trim();

    if (!normalizedName) {
      toast.error("食材名を入力してください");
      return;
    }

    try {
      const listRes = await fetchWithAuth("/foods");
      const listData = (await listRes.json()) as FoodsResponse;

      if (!listRes.ok) {
        toast.error(listData.message ?? "食材一覧の取得に失敗しました");
        return;
      }

      const existing = (listData.foods ?? []).find(
        (food) => food.name.toLowerCase() === normalizedName.toLowerCase(),
      );
      const res = existing
        ? await fetchWithAuth(`/foods/${existing._id}`, {
            method: "PUT",
            body: JSON.stringify({
              quantity: existing.quantity + Number(quantity),
            }),
          })
        : await fetchWithAuth("/foods", {
            method: "POST",
            body: JSON.stringify({
              name: normalizedName,
              quantity: Number(quantity),
            }),
          });

      const data = (await res.json()) as { message?: string };

      if (!res.ok) {
        toast.error(data.message ?? "食材の追加に失敗しました");
        return;
      }

      toast.success("食材を追加しました");
      router.push("/foods");
    } catch (error) {
      console.error("食材の追加に失敗しました", error);
      toast.error("食材の追加に失敗しました");
    }
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-2xl px-4">
      <div className="rounded-2xl border border-white/40 bg-white/55 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.10)] backdrop-blur-md">
        <Link
          href="/foods"
          className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-700 transition hover:bg-white"
          aria-label="戻る"
        >
          <i className="fa-solid fa-angle-left" />
        </Link>
        <h2 className="mb-6 text-center text-2xl font-bold tracking-wide text-slate-800">
          食材を追加
        </h2>
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <label
              htmlFor="name"
              className="text-sm font-medium text-slate-700"
            >
              食材名
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-slate-800 outline-none backdrop-blur-sm transition focus:border-sky-300 focus:ring-2 focus:ring-sky-200/60"
              placeholder="例: にんじん"
              autoComplete="off"
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="quantity"
              className="text-sm font-medium text-slate-700"
            >
              数量
            </label>
            <input
              id="quantity"
              name="quantity"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-slate-800 outline-none backdrop-blur-sm transition focus:border-sky-300 focus:ring-2 focus:ring-sky-200/60"
              placeholder="例: 3"
              autoComplete="off"
              min={1}
              required
            />
          </div>
          <button
            type="submit"
            className="mt-2 rounded-full border border-sky-300/70 bg-sky-500/90 py-2 font-bold text-white transition hover:bg-sky-600"
          >
            登録する
          </button>
        </form>
      </div>
    </div>
  );
}
