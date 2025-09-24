import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchFilters } from '../types'
import { sampleRecipes } from '../data/recipes'
import RecipeCard from '../components/RecipeCard'
import SearchBar from '../components/SearchBar'

const SearchResults: React.FC = () => {
  const [searchParams] = useSearchParams()
  const [filters, setFilters] = useState<SearchFilters>({})
  const [filteredRecipes, setFilteredRecipes] = useState(sampleRecipes)
  const [favorites, setFavorites] = useState<string[]>([])

  useEffect(() => {
    // Parse search parameters
    const query = searchParams.get('q') || undefined
    const cuisine = searchParams.get('cuisine') || undefined
    const dietary = searchParams.get('dietary')?.split(',') || undefined
    const difficulty = searchParams.get('difficulty') || undefined
    const prepTime = searchParams.get('prepTime') ? parseInt(searchParams.get('prepTime')!) : undefined
    const cookTime = searchParams.get('cookTime') ? parseInt(searchParams.get('cookTime')!) : undefined
    const rating = searchParams.get('rating') ? parseFloat(searchParams.get('rating')!) : undefined

    const newFilters: SearchFilters = {
      query,
      cuisine,
      dietaryTags: dietary,
      difficulty,
      maxPrepTime: prepTime,
      maxCookTime: cookTime,
      minRating: rating
    }

    setFilters(newFilters)
    filterRecipes(newFilters)
  }, [searchParams])

  const filterRecipes = (searchFilters: SearchFilters) => {
    let filtered = [...sampleRecipes]

    // Text search
    if (searchFilters.query) {
      const query = searchFilters.query.toLowerCase()
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(query) ||
        recipe.description.toLowerCase().includes(query) ||
        recipe.ingredients.some(ingredient =>
          ingredient.name.toLowerCase().includes(query)
        ) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(query)) ||
        recipe.cuisine.toLowerCase().includes(query)
      )
    }

    // Cuisine filter
    if (searchFilters.cuisine) {
      filtered = filtered.filter(recipe =>
        recipe.cuisine.toLowerCase() === searchFilters.cuisine!.toLowerCase()
      )
    }

    // Dietary tags filter
    if (searchFilters.dietaryTags && searchFilters.dietaryTags.length > 0) {
      filtered = filtered.filter(recipe =>
        searchFilters.dietaryTags!.every(tag =>
          recipe.dietaryTags.includes(tag)
        )
      )
    }

    // Difficulty filter
    if (searchFilters.difficulty) {
      filtered = filtered.filter(recipe =>
        recipe.difficulty === searchFilters.difficulty
      )
    }

    // Prep time filter
    if (searchFilters.maxPrepTime) {
      filtered = filtered.filter(recipe =>
        recipe.prepTime <= searchFilters.maxPrepTime!
      )
    }

    // Cook time filter
    if (searchFilters.maxCookTime) {
      filtered = filtered.filter(recipe =>
        recipe.cookTime <= searchFilters.maxCookTime!
      )
    }

    // Rating filter
    if (searchFilters.minRating) {
      filtered = filtered.filter(recipe =>
        recipe.rating >= searchFilters.minRating!
      )
    }

    setFilteredRecipes(filtered)
  }

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters)
    filterRecipes(newFilters)
  }

  const toggleFavorite = (recipeId: string) => {
    setFavorites(prev =>
      prev.includes(recipeId)
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    )
  }

  const getSearchSummary = () => {
    const parts = []
    if (filters.query) parts.push(`"${filters.query}"`)
    if (filters.cuisine) parts.push(filters.cuisine)
    if (filters.dietaryTags && filters.dietaryTags.length > 0) {
      parts.push(filters.dietaryTags.join(', '))
    }
    if (filters.difficulty) parts.push(filters.difficulty)
    
    return parts.length > 0 ? parts.join(' • ') : 'All recipes'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Search Results
          </h1>
          <p className="text-gray-600 mb-6">
            {filteredRecipes.length} recipes found for {getSearchSummary()}
          </p>
          
          {/* Search Bar */}
          <SearchBar
            initialFilters={filters}
            onFiltersChange={handleFiltersChange}
          />
        </div>

        {/* Results */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onToggleFavorite={toggleFavorite}
                isFavorite={favorites.includes(recipe.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              No recipes found
            </h2>
            <p className="text-gray-600 mb-8">
              Try adjusting your search criteria or browse our featured recipes
            </p>
            <div className="space-y-4">
              <button
                onClick={() => {
                  setFilters({})
                  setFilteredRecipes(sampleRecipes)
                }}
                className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          </div>
        )}

        {/* Load More Button (if needed) */}
        {filteredRecipes.length > 0 && filteredRecipes.length >= 12 && (
          <div className="text-center mt-12">
            <button className="bg-white text-orange-500 border border-orange-500 px-8 py-3 rounded-lg hover:bg-orange-50 transition-colors">
              Load More Recipes
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchResults
