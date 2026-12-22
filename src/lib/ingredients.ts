// Realistic product cut-out photos (transparent PNG) from TheMealDB's free
// ingredient image library. Used for decoration on the homepage.
export const ingredient = (name: string) => `https://www.themealdb.com/images/ingredients/${encodeURIComponent(name)}.png`

// One photo per category tile
export const CATEGORY_PHOTO: Record<string, string> = {
  fruits: 'Strawberries',
  vegetables: 'Broccoli',
  'dairy-eggs': 'Eggs',
  'meat-fish': 'Salmon',
  bakery: 'Bread',
  beverages: 'Orange',
  snacks: 'Peanuts',
  'pantry-staples': 'Rice',
}
