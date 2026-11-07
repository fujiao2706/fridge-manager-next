import mongoose, { Schema, Model, Types } from "mongoose";

export interface IIngredient {
  name: string;
  quantity: number;
}

export interface IRecipe {
  userId: Types.ObjectId;
  recipeName: string;
  ingredients: IIngredient[];
}

const ingredientSchema = new Schema<IIngredient>(
  {
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const recipeSchema = new Schema<IRecipe>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  recipeName: { type: String, required: true },
  ingredients: [ingredientSchema],
});

const Recipe: Model<IRecipe> =
  (mongoose.models.Recipe as Model<IRecipe>) ||
  mongoose.model<IRecipe>("Recipe", recipeSchema);

export default Recipe;
