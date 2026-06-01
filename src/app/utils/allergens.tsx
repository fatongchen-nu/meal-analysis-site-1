// Top 10 Food Allergens in the U.S. (FDA Major Food Allergens)
// Source: FDA Food Allergen Labeling and Consumer Protection Act (FALCPA)

export const MAJOR_ALLERGENS = [
  'Milk (Dairy)',
  'Eggs',
  'Fish',
  'Shellfish',
  'Tree Nuts',
  'Peanuts',
  'Wheat (Gluten)',
  'Soybeans',
  'Sesame'
] as const;

export type Allergen = typeof MAJOR_ALLERGENS[number] | 'None';

// Ingredient to allergen mapping
export const INGREDIENT_ALLERGENS: Record<string, Allergen[]> = {
  // Dairy
  'milk': ['Milk (Dairy)'],
  'cheese': ['Milk (Dairy)'],
  'feta cheese': ['Milk (Dairy)'],
  'parmesan': ['Milk (Dairy)'],
  'mozzarella': ['Milk (Dairy)'],
  'butter': ['Milk (Dairy)'],
  'cream': ['Milk (Dairy)'],
  'yogurt': ['Milk (Dairy)'],
  'whey': ['Milk (Dairy)'],

  // Eggs
  'egg': ['Eggs'],
  'eggs': ['Eggs'],
  'mayonnaise': ['Eggs'],

  // Fish
  'salmon': ['Fish'],
  'tuna': ['Fish'],
  'cod': ['Fish'],
  'tilapia': ['Fish'],
  'fish sauce': ['Fish'],

  // Shellfish
  'shrimp': ['Shellfish'],
  'crab': ['Shellfish'],
  'lobster': ['Shellfish'],
  'clams': ['Shellfish'],
  'mussels': ['Shellfish'],

  // Tree Nuts
  'almonds': ['Tree Nuts'],
  'walnuts': ['Tree Nuts'],
  'cashews': ['Tree Nuts'],
  'pecans': ['Tree Nuts'],
  'pistachios': ['Tree Nuts'],
  'pine nuts': ['Tree Nuts'],

  // Peanuts
  'peanuts': ['Peanuts'],
  'peanut butter': ['Peanuts'],
  'peanut oil': ['Peanuts'],

  // Wheat/Gluten
  'wheat': ['Wheat (Gluten)'],
  'flour': ['Wheat (Gluten)'],
  'pasta': ['Wheat (Gluten)'],
  'bread': ['Wheat (Gluten)'],
  'penne pasta': ['Wheat (Gluten)'],
  'whole wheat pasta': ['Wheat (Gluten)'],
  'spaghetti': ['Wheat (Gluten)'],
  'noodles': ['Wheat (Gluten)'],
  'breadcrumbs': ['Wheat (Gluten)'],

  // Soy
  'soy sauce': ['Soybeans'],
  'tofu': ['Soybeans'],
  'edamame': ['Soybeans'],
  'soybean oil': ['Soybeans'],

  // Sesame
  'sesame seeds': ['Sesame'],
  'tahini': ['Sesame'],
  'sesame oil': ['Sesame']
};

// Detect allergens from a list of ingredients
export function detectAllergens(ingredients: string[]): Allergen[] {
  const allergenSet = new Set<Allergen>();

  for (const ingredient of ingredients) {
    const lowerIngredient = ingredient.toLowerCase();

    // Check for exact matches
    if (INGREDIENT_ALLERGENS[lowerIngredient]) {
      INGREDIENT_ALLERGENS[lowerIngredient].forEach(a => allergenSet.add(a));
    } else {
      // Check for partial matches
      for (const [key, allergens] of Object.entries(INGREDIENT_ALLERGENS)) {
        if (lowerIngredient.includes(key)) {
          allergens.forEach(a => allergenSet.add(a));
        }
      }
    }
  }

  const allergens = Array.from(allergenSet);
  return allergens.length > 0 ? allergens : ['None'];
}

// Check if a meal is safe for specific dietary restrictions
export function isSafeForDiet(allergens: Allergen[], dietaryRestriction: string): boolean {
  const allergenList = allergens.filter(a => a !== 'None');

  switch (dietaryRestriction.toLowerCase()) {
    case 'vegan':
      return !allergenList.includes('Milk (Dairy)') && !allergenList.includes('Eggs');
    case 'vegetarian':
      return !allergenList.includes('Fish') && !allergenList.includes('Shellfish');
    case 'dairy-free':
      return !allergenList.includes('Milk (Dairy)');
    case 'gluten-free':
      return !allergenList.includes('Wheat (Gluten)');
    case 'nut-free':
      return !allergenList.includes('Tree Nuts') && !allergenList.includes('Peanuts');
    default:
      return true;
  }
}
