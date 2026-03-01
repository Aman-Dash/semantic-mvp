export type AddOn = {
  id: number;
  name: string;
  type: string;
};

export type Dish = {
  id: number;
  name: string;
  recommendedAddOns: number[];
};

// Preloaded Add-ons
export const addOns: AddOn[] = [
  { id: 1, name: "Garlic Bread", type: "side" },
  { id: 2, name: "French Fries", type: "side" },
  { id: 3, name: "Coke", type: "drink" },
  { id: 4, name: "Extra Cheese", type: "topping" },
  { id: 5, name: "Chili Flakes", type: "topping" },
  { id: 6, name: "Chicken Strips", type: "side" },
];

// Dishes with possible add-on relationships
export const dishes: Dish[] = [
  { id: 1, name: "Margherita Pizza", recommendedAddOns: [1, 4, 5] },
  { id: 2, name: "Veg Burger", recommendedAddOns: [2, 3, 6] },
  { id: 3, name: "Pasta Alfredo", recommendedAddOns: [1, 4, 3] },
  { id: 4, name: "Grilled Sandwich", recommendedAddOns: [2, 3] },
  { id: 5, name: "Chicken Biryani", recommendedAddOns: [3, 6] },
];

// "Semantic" scoring (simple for MVP)
function score(text: string, query: string): number {
  const t = text.toLowerCase();
  const q = query.toLowerCase();
  if (t.includes(q)) return 1;
  return 0;
}

export function recommendAddOns(query: string): AddOn[] {
  if (!query.trim()) return [];

  // Step 1: Find matching dish
  const matchedDish =
    dishes
      .map(dish => ({
        dish,
        score: score(dish.name, query)
      }))
      .filter(result => result.score > 0)
      .sort((a, b) => b.score - a.score)[0];

  if (!matchedDish) return [];

  // Step 2: Return add-ons mapped to that dish
  return addOns.filter(a => matchedDish.dish.recommendedAddOns.includes(a.id));
}