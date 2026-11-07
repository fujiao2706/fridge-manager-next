"use client";

import type { Food } from "@/types";
import Trash from "../ui/Trash";
import FoodItem from "./FoodItem";
import ChangeQuantity from "./ChangeQuantity";

type FoodCardProps = {
  food: Food;
  id: string;
  refetch: () => void;
  endpoint?: string;
};

export default function FoodCard({
  food,
  id,
  refetch,
  endpoint = "foods",
}: FoodCardProps) {
  return (
    <div className="group flex flex-col gap-3 rounded-2xl border border-white/40 bg-white/55 px-4 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.10)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/65 hover:shadow-[0_16px_40px_rgb(0,0,0,0.16)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 [&_p]:text-center">
          <FoodItem food={food} />
        </div>
        <div className="shrink-0 pt-0.5">
          <Trash id={id} endpoint={endpoint} refetch={refetch} />
        </div>
      </div>
      <div className="flex w-full justify-center">
        <ChangeQuantity key={food.quantity} food={food} />
      </div>
    </div>
  );
}
