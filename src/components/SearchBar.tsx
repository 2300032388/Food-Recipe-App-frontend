import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Filter, X } from 'lucide-react'
import { SearchFilters } from '../types'
import { cuisines, dietaryTags, difficultyLevels } from '../data/recipes'

interface SearchBarProps {
  initialFilters?: SearchFilters
  showFilters?: boolean
  onFiltersChange?: (filters: SearchFilters) => void
}

const SearchBar: React.FC<SearchBarProps> = ({
  initialFilters = {},
  showFilters = true,
  onFiltersChange
}) => {
  const [searchQuery, setSearchQuery] = useState(initialFilters.query || '')
  const [filters, setFilters] = useState<SearchFilters>(initialFilters)
  const [showFilterPanel, setShowFilterPanel] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const searchParams = new URLSearchParams()
    
    if (searchQuery.trim()) {
      searchParams.set('q', searchQuery.trim())
    }
    if (filters.cuisine) {
      searchParams.set('cuisine', filters.cuisine)
    }
    if (filters.dietaryTags && filters.dietaryTags.length > 0) {
      searchParams.set('dietary', filters.dietaryTags.join(','))
    }
    if (filters.difficulty) {
      searchParams.set('difficulty', filters.difficulty)
    }
    if (filters.maxPrepTime) {
      searchParams.set('prepTime', filters.maxPrepTime.toString())
    }
    if (filters.maxCookTime) {
      searchParams.set('cookTime', filters.maxCookTime.toString())
    }
    if (filters.minRating) {
      searchParams.set('rating', filters.minRating.toString())
    }

    navigate(`/search?${searchParams.toString()}`)
  }

  const updateFilters = (newFilters: Partial<SearchFilters>) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    onFiltersChange?.(updatedFilters)
  }

  const toggleDietaryTag = (tag: string) => {
    const currentTags = filters.dietaryTags || []
    const newTags = currentTags.includes(tag)
      ? currentTags.filter(t => t !== tag)
      : [...currentTags, tag]
    updateFilters({ dietaryTags: newTags })
  }

  const clearFilters = () => {
    const clearedFilters: SearchFilters = {}
    setFilters(clearedFilters)
    onFiltersChange?.(clearedFilters)
  }

  const hasActiveFilters = Object.values(filters).some(value => 
    value !== undefined && value !== '' && 
    (Array.isArray(value) ? value.length > 0 : true)
  )

  return (
    <div className="w-full">
      {/* Search Form */}
      <form onSubmit={handleSearch} className="relative">
        <div className="flex">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search recipes, ingredients, cuisines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
          </div>
          
          {showFilters && (
            <button
              type="button"
              onClick={() => setShowFilterPanel(!showFilterPanel)}
              className={`px-4 py-3 border-t border-b border-gray-300 flex items-center space-x-2 ${
                hasActiveFilters ? 'bg-orange-50 text-orange-600' : 'bg-white text-gray-600'
              } hover:bg-gray-50`}
            >
              <Filter className="h-5 w-5" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {Object.values(filters).filter(v => v !== undefined && v !== '' && (Array.isArray(v) ? v.length > 0 : true)).length}
                </span>
              )}
            </button>
          )}
          
          <button
            type="submit"
            className="px-6 py-3 bg-orange-500 text-white rounded-r-lg hover:bg-orange-600 transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {/* Filter Panel */}
      {showFilters && showFilterPanel && (
        <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800"
              >
                <X className="h-4 w-4" />
                <span>Clear all</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Cuisine */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cuisine
              </label>
              <select
                value={filters.cuisine || ''}
                onChange={(e) => updateFilters({ cuisine: e.target.value || undefined })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">All cuisines</option>
                {cuisines.map((cuisine) => (
                  <option key={cuisine} value={cuisine}>
                    {cuisine}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={filters.difficulty || ''}
                onChange={(e) => updateFilters({ difficulty: e.target.value || undefined })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">All levels</option>
                {difficultyLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>

            {/* Max Prep Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Prep Time (minutes)
              </label>
              <input
                type="number"
                value={filters.maxPrepTime || ''}
                onChange={(e) => updateFilters({ maxPrepTime: e.target.value ? parseInt(e.target.value) : undefined })}
                placeholder="Any"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Max Cook Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Cook Time (minutes)
              </label>
              <input
                type="number"
                value={filters.maxCookTime || ''}
                onChange={(e) => updateFilters({ maxCookTime: e.target.value ? parseInt(e.target.value) : undefined })}
                placeholder="Any"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Min Rating */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Rating
              </label>
              <select
                value={filters.minRating || ''}
                onChange={(e) => updateFilters({ minRating: e.target.value ? parseFloat(e.target.value) : undefined })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">Any rating</option>
                <option value="4">4+ stars</option>
                <option value="4.5">4.5+ stars</option>
                <option value="4.8">4.8+ stars</option>
              </select>
            </div>
          </div>

          {/* Dietary Tags */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dietary Preferences
            </label>
            <div className="flex flex-wrap gap-2">
              {dietaryTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleDietaryTag(tag)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    filters.dietaryTags?.includes(tag)
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchBar
