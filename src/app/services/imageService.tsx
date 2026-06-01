// Service to fetch meal images with specific, accurate food photography

// Highly specific meal images that accurately represent each dish
const SPECIFIC_MEAL_IMAGES: Record<string, string> = {
  // Specific Chicken Dishes
  'grilled chicken bowl': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
  'grilled chicken breast': 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80',
  'chicken teriyaki': 'https://images.unsplash.com/photo-1606844443367-4c8de6763700?w=800&q=80',

  // Specific Pasta Dishes
  'pasta primavera': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80',
  'mediterranean pasta': 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&q=80',
  'pesto pasta': 'https://images.unsplash.com/photo-1516685018646-549198525c1b?w=800&q=80',
  'alfredo pasta': 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800&q=80',
  'marinara pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80',
  'whole wheat pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80',

  // Vegetarian Burgers (NO MEAT)
  'veggie burger': 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=800&q=80',
  'vegetarian burger': 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=800&q=80',
  'black bean burger': 'https://images.unsplash.com/photo-1585238341710-4a90e04c3d6a?w=800&q=80',

  // Meat Burgers
  'burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
  'cheeseburger': 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=800&q=80',
  'bacon burger': 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&q=80',

  // Specific Salads
  'garden salad': 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80',
  'caesar salad': 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&q=80',
  'greek salad': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80',
  'chicken salad': 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=800&q=80',
  'cobb salad': 'https://images.unsplash.com/photo-1607532941433-304659e8198a?w=800&q=80',
  'side salad': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',

  // Bowls
  'rice bowl': 'https://images.unsplash.com/photo-1546069901-eacef0df6022?w=800&q=80',
  'chicken rice bowl': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
  'buddha bowl': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
  'poke bowl': 'https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?w=800&q=80',

  // Sides
  'french fries': 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80',
  'fries': 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80',
  'roasted vegetables': 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800&q=80',
  'brown rice': 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=800&q=80',
  'white rice': 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=800&q=80',

  // More Vegetarian Options
  'veggie bowl': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
  'vegetable stir fry': 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80',
  'tofu bowl': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
  'quinoa bowl': 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800&q=80',
  'falafel': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80',
  'veggie wrap': 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&q=80',

  // Pizza (Vegetarian options)
  'margherita pizza': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80',
  'veggie pizza': 'https://images.unsplash.com/photo-1571407970349-bc81e7e96a47?w=800&q=80',
  'cheese pizza': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',

  // Sandwiches
  'veggie sandwich': 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&q=80',
  'grilled cheese': 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=800&q=80',

  // Default
  'default': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80'
};

export async function getMealImage(mealName: string): Promise<string> {
  // Normalize meal name
  const lowerName = mealName.toLowerCase();

  // Try exact match first (most specific)
  if (SPECIFIC_MEAL_IMAGES[lowerName]) {
    return SPECIFIC_MEAL_IMAGES[lowerName];
  }

  // Try to find the most specific match by checking longer phrases first
  const keys = Object.keys(SPECIFIC_MEAL_IMAGES).sort((a, b) => b.length - a.length);

  for (const key of keys) {
    if (lowerName.includes(key)) {
      return SPECIFIC_MEAL_IMAGES[key];
    }
  }

  // Return default food image
  return SPECIFIC_MEAL_IMAGES['default'];
}

// Get multiple meal images
export async function getMealImages(mealNames: string[]): Promise<Record<string, string>> {
  const images: Record<string, string> = {};

  for (const mealName of mealNames) {
    images[mealName] = await getMealImage(mealName);
  }

  return images;
}
