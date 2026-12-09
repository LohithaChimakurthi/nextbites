export type Recipe = {
  id: string;
  title: string;
  description: string;
  minutes: number;
  cuisine: string;
  difficulty: "Easy" | "Medium";
  category: string;
  image: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "creamy-tomato-pasta",
    title: "Creamy Tomato Pasta",
    description: "Silky tomato sauce, fresh basil and a little parmesan make this a weeknight favorite.",
    minutes: 25,
    cuisine: "Italian",
    difficulty: "Easy",
    category: "Comfort food",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900&q=85",
    ingredients: ["250 g pasta", "2 tbsp olive oil", "2 garlic cloves, minced", "1 cup tomato passata", "1/3 cup cream", "Fresh basil and parmesan"],
    steps: ["Cook the pasta in salted boiling water until al dente.", "Warm olive oil and garlic in a pan, then stir in the tomato passata.", "Add cream and simmer for 3–4 minutes.", "Toss the drained pasta with the sauce and finish with basil and parmesan."]
  },
  {
    id: "avocado-toast",
    title: "Garden Avocado Toast",
    description: "Crunchy sourdough topped with creamy avocado, lemon and garden-fresh herbs.",
    minutes: 10,
    cuisine: "Modern",
    difficulty: "Easy",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&q=85",
    ingredients: ["2 slices sourdough bread", "1 ripe avocado", "1 tsp lemon juice", "Salt and black pepper", "Cherry tomatoes and fresh herbs"],
    steps: ["Toast the sourdough until golden and crisp.", "Mash the avocado with lemon juice, salt and pepper.", "Spread the avocado over the toast.", "Top with sliced tomatoes and fresh herbs, then serve."]
  },
  {
    id: "veggie-buddha-bowl",
    title: "Rainbow Buddha Bowl",
    description: "A colorful bowl of roasted vegetables, grains and a bright tahini dressing.",
    minutes: 35,
    cuisine: "Fusion",
    difficulty: "Medium",
    category: "Fresh & healthy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85",
    ingredients: ["1 cup cooked quinoa", "1 sweet potato, cubed", "1 cup broccoli florets", "1/2 cup chickpeas", "2 tbsp tahini", "1 tbsp lemon juice"],
    steps: ["Roast the sweet potato and broccoli at 200°C until tender.", "Whisk tahini, lemon juice and a splash of water into a dressing.", "Divide quinoa between bowls and add the roasted vegetables and chickpeas.", "Drizzle with dressing and serve."]
  },
  {
    id: "blueberry-pancakes",
    title: "Fluffy Blueberry Pancakes",
    description: "Golden, soft pancakes bursting with blueberries and finished with maple syrup.",
    minutes: 20,
    cuisine: "American",
    difficulty: "Easy",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=900&q=85",
    ingredients: ["1 cup all-purpose flour", "1 tbsp sugar", "1 tsp baking powder", "3/4 cup milk", "1 egg", "3/4 cup blueberries", "Maple syrup"],
    steps: ["Whisk flour, sugar and baking powder in a bowl.", "Add milk and egg, then mix just until combined.", "Fold in the blueberries.", "Cook small portions on a lightly greased pan until bubbles form; flip and cook until golden.", "Serve warm with maple syrup."]
  },
  {
    id: "chickpea-curry",
    title: "Golden Chickpea Curry",
    description: "A warming, gently spiced curry with chickpeas, coconut milk and fresh coriander.",
    minutes: 30,
    cuisine: "Indian",
    difficulty: "Easy",
    category: "Plant-based",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&q=85",
    ingredients: ["1 tbsp oil", "1 onion, chopped", "2 tsp curry powder", "1 can chickpeas, drained", "1 cup coconut milk", "1 cup chopped tomatoes", "Fresh coriander"],
    steps: ["Heat oil in a pan and cook the onion until soft.", "Stir in curry powder and cook for 30 seconds.", "Add chickpeas, coconut milk and tomatoes.", "Simmer for 15–20 minutes until thick and fragrant.", "Top with coriander and serve with rice."]
  },
  {
    id: "mango-smoothie",
    title: "Sunshine Mango Smoothie",
    description: "A cool, creamy blend of ripe mango, yogurt and a squeeze of lime.",
    minutes: 5,
    cuisine: "Tropical",
    difficulty: "Easy",
    category: "Quick & easy",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=900&q=85",
    ingredients: ["1 ripe mango, peeled and cubed", "1/2 cup plain yogurt", "1/2 cup milk", "1 tsp lime juice", "Ice cubes"],
    steps: ["Add mango, yogurt, milk and lime juice to a blender.", "Add a handful of ice cubes.", "Blend until smooth and creamy.", "Pour into a glass and enjoy immediately."]
  }
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}
