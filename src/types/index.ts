export interface Recipe {
  id: string
  title: string
  description: string
  image: string
  prepTime: number // in minutes
  cookTime: number // in minutes
  servings: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
  cuisine: string
  dietaryTags: string[] // e.g., ['vegetarian', 'gluten-free', 'dairy-free']
  ingredients: Ingredient[]
  instructions: string[]
  author: User
  rating: number
  reviewCount: number
  createdAt: string
  updatedAt: string
  tags: string[]
}

export interface Ingredient {
  name: string
  amount: string
  unit: string
  notes?: string
}

export interface User {
  id: string
  name: string
  avatar?: string
  bio?: string
  joinDate: string
  recipeCount: number
  followerCount: number
}

export interface Review {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  comment: string
  createdAt: string
}

export interface Collection {
  id: string
  name: string
  description: string
  recipes: string[] // recipe IDs
  isPublic: boolean
  createdAt: string
  updatedAt: string
}

export interface SearchFilters {
  query?: string
  cuisine?: string
  dietaryTags?: string[]
  difficulty?: string
  maxPrepTime?: number
  maxCookTime?: number
  minRating?: number
}

export interface RecipeFormData {
  title: string
  description: string
  image: string
  prepTime: number
  cookTime: number
  servings: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
  cuisine: string
  dietaryTags: string[]
  ingredients: Ingredient[]
  instructions: string[]
  tags: string[]
}
