import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp, Clock, Star } from 'lucide-react'
import RecipeCard from '../components/RecipeCard'
import SearchBar from '../components/SearchBar'
import { sampleRecipes } from '../data/recipes'
import { Recipe } from '../types'

const Home: React.FC = () => {
  const [favorites, setFavorites] = useState<string[]>([])

  const toggleFavorite = (recipeId: string) => {
    setFavorites(prev => 
      prev.includes(recipeId) 
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    )
  }

  // Get featured recipes (top rated)
  const featuredRecipes = sampleRecipes
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3)

  // Get trending recipes (most reviews)
  const trendingRecipes = sampleRecipes
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 6)

  // Get quick recipes (under 30 minutes total)
  const quickRecipes = sampleRecipes
    .filter(recipe => recipe.prepTime + recipe.cookTime <= 30)
    .slice(0, 4)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Amazing Recipes
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100">
              Find, save, and share delicious recipes from around the world
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <SearchBar showFilters={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Recipes</h2>
            <Link
              to="/search"
              className="flex items-center space-x-2 text-orange-500 hover:text-orange-600 transition-colors"
            >
              <span>View all</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onToggleFavorite={toggleFavorite}
                isFavorite={favorites.includes(recipe.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick & Easy */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-3 mb-8">
            <Clock className="h-8 w-8 text-orange-500" />
            <h2 className="text-3xl font-bold text-gray-900">Quick & Easy</h2>
            <span className="text-gray-600">(30 minutes or less)</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onToggleFavorite={toggleFavorite}
                isFavorite={favorites.includes(recipe.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Recipes */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-3 mb-8">
            <TrendingUp className="h-8 w-8 text-orange-500" />
            <h2 className="text-3xl font-bold text-gray-900">Trending Now</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onToggleFavorite={toggleFavorite}
                isFavorite={favorites.includes(recipe.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Browse by Category
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'Italian', icon: '🍝', count: 12 },
              { name: 'Asian', icon: '🍜', count: 18 },
              { name: 'Mediterranean', icon: '🥗', count: 15 },
              { name: 'Mexican', icon: '🌮', count: 10 },
              { name: 'Desserts', icon: '🍰', count: 22 },
              { name: 'Healthy', icon: '🥑', count: 25 }
            ].map((category) => (
              <Link
                key={category.name}
                to={`/search?cuisine=${category.name}`}
                className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow group"
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {category.count} recipes
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Share Your Favorite Recipe
          </h2>
          <p className="text-xl mb-8 text-orange-100">
            Join our community and help others discover amazing dishes
          </p>
          <Link
            to="/submit"
            className="inline-flex items-center space-x-2 bg-white text-orange-500 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            <span>Submit Recipe</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
