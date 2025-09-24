import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  Clock, 
  Users, 
  Star, 
  Heart, 
  Share2, 
  ChefHat, 
  Utensils,
  ArrowLeft,
  Plus,
  Minus
} from 'lucide-react'
import { sampleRecipes } from '../data/recipes'
import { Recipe } from '../types'

const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [servings, setServings] = useState(4)
  const [isFavorite, setIsFavorite] = useState(false)
  const [activeTab, setActiveTab] = useState<'ingredients' | 'instructions'>('ingredients')

  useEffect(() => {
    const foundRecipe = sampleRecipes.find(r => r.id === id)
    setRecipe(foundRecipe || null)
    if (foundRecipe) {
      setServings(foundRecipe.servings)
    }
  }, [id])

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Recipe not found</h1>
          <Link
            to="/"
            className="text-orange-500 hover:text-orange-600 transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    )
  }

  const totalTime = recipe.prepTime + recipe.cookTime
  const servingsMultiplier = servings / recipe.servings

  const adjustIngredientAmount = (amount: string, unit: string) => {
    const numericAmount = parseFloat(amount)
    if (isNaN(numericAmount)) return amount
    
    const adjustedAmount = numericAmount * servingsMultiplier
    return adjustedAmount % 1 === 0 ? adjustedAmount.toString() : adjustedAmount.toFixed(1)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800'
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'Hard':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to recipes</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recipe Image */}
          <div className="lg:col-span-2">
            <div className="relative">
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-96 lg:h-[500px] object-cover rounded-lg shadow-lg"
              />
              
              {/* Favorite Button */}
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
              >
                <Heart
                  className={`h-6 w-6 ${
                    isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'
                  }`}
                />
              </button>

              {/* Share Button */}
              <button className="absolute top-4 right-16 p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow">
                <Share2 className="h-6 w-6 text-gray-400" />
              </button>
            </div>
          </div>

          {/* Recipe Info */}
          <div className="space-y-6">
            {/* Title and Rating */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {recipe.title}
              </h1>
              <p className="text-gray-600 mb-4">
                {recipe.description}
              </p>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">{recipe.rating}</span>
                  <span className="text-gray-500">({recipe.reviewCount} reviews)</span>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(
                    recipe.difficulty
                  )}`}
                >
                  {recipe.difficulty}
                </span>
              </div>
            </div>

            {/* Recipe Meta */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recipe Info</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-600">Prep Time</span>
                  </div>
                  <span className="font-medium">{recipe.prepTime} min</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <ChefHat className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-600">Cook Time</span>
                  </div>
                  <span className="font-medium">{recipe.cookTime} min</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Utensils className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-600">Total Time</span>
                  </div>
                  <span className="font-medium">{totalTime} min</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-600">Servings</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setServings(Math.max(1, servings - 1))}
                      className="p-1 rounded-full hover:bg-gray-100"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-medium w-8 text-center">{servings}</span>
                    <button
                      onClick={() => setServings(servings + 1)}
                      className="p-1 rounded-full hover:bg-gray-100"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Author */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Author</h3>
              <div className="flex items-center space-x-3">
                <img
                  src={recipe.author.avatar}
                  alt={recipe.author.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-medium text-gray-900">{recipe.author.name}</h4>
                  <p className="text-sm text-gray-600">{recipe.author.bio}</p>
                  <p className="text-xs text-gray-500">
                    {recipe.author.recipeCount} recipes • {recipe.author.followerCount} followers
                  </p>
                </div>
              </div>
            </div>

            {/* Dietary Tags */}
            {recipe.dietaryTags.length > 0 && (
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Dietary Info</h3>
                <div className="flex flex-wrap gap-2">
                  {recipe.dietaryTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Ingredients and Instructions */}
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-sm">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'ingredients'
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Ingredients
                </button>
                <button
                  onClick={() => setActiveTab('instructions')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'instructions'
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Instructions
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'ingredients' && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Ingredients ({servings} servings)
                  </h3>
                  <ul className="space-y-3">
                    {recipe.ingredients.map((ingredient, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <span className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-gray-700">
                          <span className="font-medium">
                            {adjustIngredientAmount(ingredient.amount, ingredient.unit)} {ingredient.unit}
                          </span>
                          {' '}{ingredient.name}
                          {ingredient.notes && (
                            <span className="text-gray-500 italic"> ({ingredient.notes})</span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'instructions' && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Instructions
                  </h3>
                  <ol className="space-y-4">
                    {recipe.instructions.map((instruction, index) => (
                      <li key={index} className="flex items-start space-x-4">
                        <span className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-medium mt-0.5 flex-shrink-0">
                          {index + 1}
                        </span>
                        <p className="text-gray-700 leading-relaxed">{instruction}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecipeDetail
