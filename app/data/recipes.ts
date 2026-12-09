export type Recipe = {
  id: string;
  title: string;
  description: string;
  minutes: number;
  cuisine: string;
  difficulty: "Easy" | "Medium";
  category: string;
  image: string;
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
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900&q=85"
  },
  {
    id: "avocado-toast",
    title: "Garden Avocado Toast",
    description: "Crunchy sourdough topped with creamy avocado, lemon and garden-fresh herbs.",
    minutes: 10,
    cuisine: "Modern",
    difficulty: "Easy",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&q=85"
  },
  {
    id: "veggie-buddha-bowl",
    title: "Rainbow Buddha Bowl",
    description: "A colorful bowl of roasted vegetables, grains and a bright tahini dressing.",
    minutes: 35,
    cuisine: "Fusion",
    difficulty: "Medium",
    category: "Fresh & healthy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85"
  },
  {
    id: "blueberry-pancakes",
    title: "Fluffy Blueberry Pancakes",
    description: "Golden, soft pancakes bursting with blueberries and finished with maple syrup.",
    minutes: 20,
    cuisine: "American",
    difficulty: "Easy",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=900&q=85"
  },
  {
    id: "chickpea-curry",
    title: "Golden Chickpea Curry",
    description: "A warming, gently spiced curry with chickpeas, coconut milk and fresh coriander.",
    minutes: 30,
    cuisine: "Indian",
    difficulty: "Easy",
    category: "Plant-based",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&q=85"
  },
  {
    id: "mango-smoothie",
    title: "Sunshine Mango Smoothie",
    description: "A cool, creamy blend of ripe mango, yogurt and a squeeze of lime.",
    minutes: 5,
    cuisine: "Tropical",
    difficulty: "Easy",
    category: "Quick & easy",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=900&q=85"
  }
];