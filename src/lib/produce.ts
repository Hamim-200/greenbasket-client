// 3D produce illustrations in /public/images/produce
// (Microsoft Fluent Emoji, MIT licence: see LICENSE-fluentui-emoji.txt there).

export type ProduceName =
  | 'apple' | 'avocado' | 'bags' | 'baguette' | 'banana' | 'basket' | 'bell-pepper' | 'bottle' | 'bread'
  | 'broccoli' | 'butter' | 'carrot' | 'cart' | 'cheese' | 'chicken' | 'chocolate' | 'coconut' | 'coffee'
  | 'cookie' | 'corn' | 'croissant' | 'egg' | 'eggplant' | 'fish' | 'garlic' | 'grapes' | 'green-apple'
  | 'herb' | 'honey' | 'jar' | 'juice' | 'kiwi' | 'leaf' | 'leafy-green' | 'lemon' | 'mango' | 'meat' | 'milk'
  | 'onion' | 'orange' | 'peanuts' | 'pineapple' | 'potato' | 'rice' | 'salad' | 'salt' | 'sheaf' | 'shrimp'
  | 'strawberry' | 'tea' | 'tomato' | 'truck' | 'watermelon'

export const produce = (name: ProduceName) => `/images/produce/${name}.webp`

// Each category gets its own pastel wash and illustrations
export const CATEGORY_STYLE: Record<string, { wash: string; images: ProduceName[] }> = {
  fruits: { wash: 'bg-wash-rose', images: ['apple', 'banana', 'grapes'] },
  vegetables: { wash: 'bg-wash-sage', images: ['carrot', 'broccoli', 'tomato'] },
  'dairy-eggs': { wash: 'bg-wash-sky', images: ['milk', 'cheese', 'egg'] },
  'meat-fish': { wash: 'bg-wash-peach', images: ['fish', 'meat', 'shrimp'] },
  bakery: { wash: 'bg-wash-sand', images: ['bread', 'croissant', 'baguette'] },
  beverages: { wash: 'bg-wash-mint', images: ['juice', 'coffee', 'tea'] },
  snacks: { wash: 'bg-wash-lilac', images: ['cookie', 'chocolate', 'peanuts'] },
  'pantry-staples': { wash: 'bg-wash-butter', images: ['rice', 'honey', 'jar'] },
}

export const categoryStyle = (slug?: string) => (slug && CATEGORY_STYLE[slug]) || { wash: 'bg-secondary', images: ['basket'] as ProduceName[] }

// Picks the closest illustration for a product name, e.g. "Sundarban Honey" -> honey.
// Used only when a product photo cannot be loaded.
const KEYWORDS: [RegExp, ProduceName][] = [
  [/honey/i, 'honey'], [/rice|chal/i, 'rice'], [/bread|toast|bun/i, 'bread'], [/croissant/i, 'croissant'],
  [/biscuit|cookie/i, 'cookie'], [/chocolate/i, 'chocolate'], [/peanut|cashew|nut/i, 'peanuts'],
  [/fish|salmon|hilsa|rui/i, 'fish'], [/prawn|shrimp/i, 'shrimp'], [/chicken|poultry/i, 'chicken'],
  [/beef|mutton|meat/i, 'meat'], [/egg/i, 'egg'], [/milk/i, 'milk'], [/cheese/i, 'cheese'], [/butter/i, 'butter'],
  [/yogurt|doi/i, 'jar'], [/banana/i, 'banana'], [/mango/i, 'mango'], [/green apple/i, 'green-apple'],
  [/apple/i, 'apple'], [/lemon|lime/i, 'lemon'], [/orange|malta/i, 'orange'], [/strawberr/i, 'strawberry'],
  [/grape/i, 'grapes'], [/watermelon/i, 'watermelon'], [/potato/i, 'potato'], [/tomato/i, 'tomato'],
  [/carrot/i, 'carrot'], [/spinach|shak|lettuce/i, 'leafy-green'], [/broccoli/i, 'broccoli'], [/onion/i, 'onion'],
  [/garlic/i, 'garlic'], [/pepper|capsicum/i, 'bell-pepper'], [/brinjal|eggplant/i, 'eggplant'],
  [/juice/i, 'juice'], [/tea/i, 'tea'], [/coffee/i, 'coffee'], [/oil|sauce/i, 'bottle'], [/sugar|salt/i, 'salt'],
  [/dal|lentil|flour|atta/i, 'sheaf'],
]

export function productIllustration(name: string, categorySlug?: string): string {
  const match = KEYWORDS.find(([pattern]) => pattern.test(name))
  return produce(match ? match[1] : categoryStyle(categorySlug).images[0])
}
