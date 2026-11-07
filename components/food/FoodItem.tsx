import type { Food } from "@/types";

type FoodItemProps = {
  food: Pick<Food, "name">;
};

export default function FoodItem({ food }: FoodItemProps) {
  return (
    <div className="w-full text-center">
      <p className="text-lg font-semibold tracking-wide text-slate-800 drop-shadow-sm">
        {food.name}
      </p>
    </div>
  );
}
