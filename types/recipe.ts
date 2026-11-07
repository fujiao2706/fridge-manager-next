export interface Ingredient {
  name: string;
  quantity: number;
}

export interface Recipe {
  _id: string;
  userId: string;
  recipeName: string;
  ingredients: Ingredient[];
}
