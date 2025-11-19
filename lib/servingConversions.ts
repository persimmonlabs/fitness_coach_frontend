export const commonServings = [
  { unit_name: 'g', unit_category: 'weight', grams_per_unit: 1 },
  { unit_name: 'oz', unit_category: 'weight', grams_per_unit: 28.35 },
  { unit_name: 'lb', unit_category: 'weight', grams_per_unit: 453.592 },
  { unit_name: 'ml', unit_category: 'volume', grams_per_unit: 1 },
  { unit_name: 'cup', unit_category: 'volume', grams_per_unit: 240 },
  { unit_name: 'tbsp', unit_category: 'volume', grams_per_unit: 15 },
  { unit_name: 'tsp', unit_category: 'volume', grams_per_unit: 5 },
]

export function convertToGrams(quantity: number, unit: string): number {
  const conversion = commonServings.find(s => s.unit_name === unit)
  if (!conversion) return quantity
  return quantity * conversion.grams_per_unit
}

export function calculateNutrition(
  per100g: { protein: number; carbs: number; fat: number; calories: number },
  grams: number
) {
  const factor = grams / 100
  return {
    protein_g: per100g.protein * factor,
    carbs_g: per100g.carbs * factor,
    fat_g: per100g.fat * factor,
    calories: per100g.calories * factor,
  }
}
