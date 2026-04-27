export interface Ingredient {
  idIngredient: string;
  strIngredient: string;
  strDescription: string | null;
  strType: string | null;
}

export interface Meal {
  strMeal: string;
  strMealThumb: string;
  idMeal: string;
}

export interface MealDetail extends Meal {
  strInstructions: string;
  strCategory: string;
  strArea: string;
  strYoutube: string;
  [key: string]: string | undefined; // For ingredients and measures
}
