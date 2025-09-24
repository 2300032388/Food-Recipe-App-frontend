import { Recipe, User } from '../types'

const sampleUsers: User[] = [
  {
    id: '1',
    name: 'Chef Maria',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    bio: 'Professional chef with 15 years of experience',
    joinDate: '2023-01-15',
    recipeCount: 45,
    followerCount: 1250
  },
  {
    id: '2',
    name: 'Home Cook John',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Passionate home cook sharing family recipes',
    joinDate: '2023-03-20',
    recipeCount: 23,
    followerCount: 340
  },
  {
    id: '3',
    name: 'Healthy Eats Sarah',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'Nutritionist and wellness advocate',
    joinDate: '2023-02-10',
    recipeCount: 67,
    followerCount: 890
  }
]

export const sampleRecipes: Recipe[] = [
  {
    id: '1',
    title: 'Classic Margherita Pizza',
    description: 'A traditional Italian pizza with fresh tomatoes, mozzarella, and basil',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&h=300&fit=crop',
    prepTime: 30,
    cookTime: 15,
    servings: 4,
    difficulty: 'Medium',
    cuisine: 'Italian',
    dietaryTags: ['vegetarian'],
    ingredients: [
      { name: 'Pizza dough', amount: '1', unit: 'ball' },
      { name: 'Tomato sauce', amount: '1/2', unit: 'cup' },
      { name: 'Fresh mozzarella', amount: '8', unit: 'oz' },
      { name: 'Fresh basil leaves', amount: '1/4', unit: 'cup' },
      { name: 'Olive oil', amount: '2', unit: 'tbsp' },
      { name: 'Salt', amount: '1', unit: 'tsp' }
    ],
    instructions: [
      'Preheat oven to 475°F (245°C)',
      'Roll out the pizza dough on a floured surface',
      'Spread tomato sauce evenly over the dough',
      'Tear mozzarella into pieces and distribute over sauce',
      'Drizzle with olive oil and sprinkle with salt',
      'Bake for 12-15 minutes until crust is golden',
      'Remove from oven and top with fresh basil leaves'
    ],
    author: sampleUsers[0],
    rating: 4.8,
    reviewCount: 127,
    createdAt: '2023-12-01',
    updatedAt: '2023-12-01',
    tags: ['pizza', 'italian', 'quick', 'dinner']
  },
  {
    id: '2',
    title: 'Chicken Teriyaki Bowl',
    description: 'Tender chicken glazed with homemade teriyaki sauce served over steamed rice',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&h=300&fit=crop',
    prepTime: 20,
    cookTime: 25,
    servings: 4,
    difficulty: 'Easy',
    cuisine: 'Japanese',
    dietaryTags: ['gluten-free'],
    ingredients: [
      { name: 'Chicken breast', amount: '1.5', unit: 'lbs' },
      { name: 'Soy sauce', amount: '1/4', unit: 'cup' },
      { name: 'Honey', amount: '3', unit: 'tbsp' },
      { name: 'Rice vinegar', amount: '2', unit: 'tbsp' },
      { name: 'Garlic', amount: '3', unit: 'cloves' },
      { name: 'Ginger', amount: '1', unit: 'tbsp' },
      { name: 'Jasmine rice', amount: '2', unit: 'cups' },
      { name: 'Green onions', amount: '2', unit: 'stalks' }
    ],
    instructions: [
      'Cut chicken into bite-sized pieces',
      'Mix soy sauce, honey, rice vinegar, garlic, and ginger for marinade',
      'Marinate chicken for 15 minutes',
      'Cook rice according to package instructions',
      'Cook chicken in a large pan over medium-high heat',
      'Add marinade and simmer until sauce thickens',
      'Serve over rice and garnish with green onions'
    ],
    author: sampleUsers[1],
    rating: 4.6,
    reviewCount: 89,
    createdAt: '2023-11-28',
    updatedAt: '2023-11-28',
    tags: ['chicken', 'asian', 'healthy', 'lunch']
  },
  {
    id: '3',
    title: 'Quinoa Buddha Bowl',
    description: 'Nutritious bowl packed with quinoa, roasted vegetables, and tahini dressing',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=300&fit=crop',
    prepTime: 15,
    cookTime: 30,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Mediterranean',
    dietaryTags: ['vegan', 'gluten-free', 'dairy-free'],
    ingredients: [
      { name: 'Quinoa', amount: '1', unit: 'cup' },
      { name: 'Sweet potato', amount: '1', unit: 'large' },
      { name: 'Broccoli', amount: '1', unit: 'head' },
      { name: 'Chickpeas', amount: '1', unit: 'can' },
      { name: 'Avocado', amount: '1', unit: 'medium' },
      { name: 'Tahini', amount: '3', unit: 'tbsp' },
      { name: 'Lemon juice', amount: '2', unit: 'tbsp' },
      { name: 'Olive oil', amount: '2', unit: 'tbsp' }
    ],
    instructions: [
      'Preheat oven to 400°F (200°C)',
      'Cook quinoa according to package instructions',
      'Cut sweet potato into cubes and roast for 25 minutes',
      'Steam broccoli until tender',
      'Drain and rinse chickpeas',
      'Make tahini dressing by mixing tahini, lemon juice, and olive oil',
      'Assemble bowls with quinoa, vegetables, and chickpeas',
      'Drizzle with tahini dressing and top with sliced avocado'
    ],
    author: sampleUsers[2],
    rating: 4.7,
    reviewCount: 156,
    createdAt: '2023-11-25',
    updatedAt: '2023-11-25',
    tags: ['healthy', 'vegan', 'lunch', 'meal-prep']
  },
  {
    id: '4',
    title: 'Chocolate Lava Cake',
    description: 'Decadent chocolate cake with a molten chocolate center',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&h=300&fit=crop',
    prepTime: 20,
    cookTime: 12,
    servings: 4,
    difficulty: 'Hard',
    cuisine: 'French',
    dietaryTags: ['vegetarian'],
    ingredients: [
      { name: 'Dark chocolate', amount: '6', unit: 'oz' },
      { name: 'Butter', amount: '6', unit: 'tbsp' },
      { name: 'Eggs', amount: '3', unit: 'large' },
      { name: 'Sugar', amount: '1/3', unit: 'cup' },
      { name: 'Flour', amount: '1/4', unit: 'cup' },
      { name: 'Vanilla extract', amount: '1', unit: 'tsp' },
      { name: 'Salt', amount: '1/4', unit: 'tsp' }
    ],
    instructions: [
      'Preheat oven to 425°F (220°C)',
      'Grease 4 ramekins with butter',
      'Melt chocolate and butter in a double boiler',
      'Beat eggs and sugar until pale and fluffy',
      'Fold in melted chocolate mixture',
      'Gently fold in flour, vanilla, and salt',
      'Divide batter among ramekins',
      'Bake for 12 minutes until edges are set but center is still soft',
      'Let cool for 1 minute before serving'
    ],
    author: sampleUsers[0],
    rating: 4.9,
    reviewCount: 203,
    createdAt: '2023-11-20',
    updatedAt: '2023-11-20',
    tags: ['dessert', 'chocolate', 'french', 'special-occasion']
  },
  {
    id: '5',
    title: 'Mediterranean Pasta Salad',
    description: 'Fresh pasta salad with tomatoes, olives, feta, and herbs',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=500&h=300&fit=crop',
    prepTime: 25,
    cookTime: 10,
    servings: 6,
    difficulty: 'Easy',
    cuisine: 'Mediterranean',
    dietaryTags: ['vegetarian'],
    ingredients: [
      { name: 'Penne pasta', amount: '1', unit: 'lb' },
      { name: 'Cherry tomatoes', amount: '2', unit: 'cups' },
      { name: 'Kalamata olives', amount: '1/2', unit: 'cup' },
      { name: 'Feta cheese', amount: '6', unit: 'oz' },
      { name: 'Red onion', amount: '1/2', unit: 'medium' },
      { name: 'Fresh basil', amount: '1/4', unit: 'cup' },
      { name: 'Olive oil', amount: '1/3', unit: 'cup' },
      { name: 'Balsamic vinegar', amount: '2', unit: 'tbsp' }
    ],
    instructions: [
      'Cook pasta according to package instructions',
      'Drain and rinse with cold water',
      'Cut cherry tomatoes in half',
      'Slice olives and red onion',
      'Crumble feta cheese',
      'Chop fresh basil',
      'Whisk together olive oil and balsamic vinegar',
      'Combine all ingredients in a large bowl',
      'Toss with dressing and refrigerate for 30 minutes'
    ],
    author: sampleUsers[1],
    rating: 4.5,
    reviewCount: 78,
    createdAt: '2023-11-18',
    updatedAt: '2023-11-18',
    tags: ['pasta', 'salad', 'mediterranean', 'side-dish']
  }
]

export const cuisines = [
  'Italian', 'Japanese', 'Mediterranean', 'French', 'Mexican', 
  'Indian', 'Thai', 'Chinese', 'American', 'Greek', 'Spanish'
]

export const dietaryTags = [
  'vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'nut-free',
  'keto', 'paleo', 'low-carb', 'high-protein', 'low-sodium'
]

export const difficultyLevels = ['Easy', 'Medium', 'Hard']
