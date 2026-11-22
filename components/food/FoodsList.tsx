"use client";

import { useFoods } from "@/hooks/useFoods";
import PlusButton from "../ui/PlusButton";
import FoodCard from "./FoodCard";

export default function FoodsList() {
  const { foods, isLoading, fetchFoods } = useFoods();

  if (isLoading) {
    return <p className="p-4 text-center text-slate-600">読み込み中...</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-3 p-4 pb-24 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {foods.length === 0 && (
        <p className="col-span-full text-center text-slate-600">
          食材は0件です
        </p>
      )}
      {foods.map((food) => (
        <FoodCard
          key={food._id}
          food={food}
          id={food._id}
          refetch={() => void fetchFoods()}
        />
      ))}
      <PlusButton path="/foods/add" />
    </div>
  );
}
