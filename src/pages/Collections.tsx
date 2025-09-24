import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Heart, BookOpen, Users, Edit, Trash2 } from 'lucide-react'
import RecipeCard from '../components/RecipeCard'
import { sampleRecipes } from '../data/recipes'
import { Collection } from '../types'

const Collections: React.FC = () => {
  const [collections, setCollections] = useState<Collection[]>([
    {
      id: '1',
      name: 'My Favorites',
      description: 'Recipes I love to make again and again',
      recipes: ['1', '3', '4'],
      isPublic: false,
      createdAt: '2023-12-01',
      updatedAt: '2023-12-01'
    },
    {
      id: '2',
      name: 'Quick Weeknight Dinners',
      description: 'Fast and easy recipes for busy weeknights',
      recipes: ['2', '5'],
      isPublic: true,
      createdAt: '2023-11-28',
      updatedAt: '2023-11-28'
    },
    {
      id: '3',
      name: 'Healthy & Nutritious',
      description: 'Nutritious recipes for a healthy lifestyle',
      recipes: ['3'],
      isPublic: true,
      createdAt: '2023-11-25',
      updatedAt: '2023-11-25'
    }
  ])

  const [favorites, setFavorites] = useState<string[]>(['1', '3', '4'])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newCollection, setNewCollection] = useState({
    name: '',
    description: '',
    isPublic: false
  })

  const toggleFavorite = (recipeId: string) => {
    setFavorites(prev =>
      prev.includes(recipeId)
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    )
  }

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault()
    if (newCollection.name.trim()) {
      const collection: Collection = {
        id: Date.now().toString(),
        name: newCollection.name,
        description: newCollection.description,
        recipes: [],
        isPublic: newCollection.isPublic,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      }
      setCollections(prev => [...prev, collection])
      setNewCollection({ name: '', description: '', isPublic: false })
      setShowCreateForm(false)
    }
  }

  const deleteCollection = (collectionId: string) => {
    setCollections(prev => prev.filter(c => c.id !== collectionId))
  }

  const getRecipesForCollection = (recipeIds: string[]) => {
    return sampleRecipes.filter(recipe => recipeIds.includes(recipe.id))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Collections</h1>
            <p className="text-gray-600">
              Organize your favorite recipes into custom collections
            </p>
          </div>
          <button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center space-x-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>New Collection</span>
          </button>
        </div>

        {/* Create Collection Form */}
        {showCreateForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Create New Collection
            </h2>
            <form onSubmit={handleCreateCollection} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Collection Name
                </label>
                <input
                  type="text"
                  value={newCollection.name}
                  onChange={(e) => setNewCollection(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Enter collection name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newCollection.description}
                  onChange={(e) => setNewCollection(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Describe your collection"
                  rows={3}
                />
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isPublic"
                  checked={newCollection.isPublic}
                  onChange={(e) => setNewCollection(prev => ({ ...prev, isPublic: e.target.checked }))}
                  className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                />
                <label htmlFor="isPublic" className="text-sm text-gray-700">
                  Make this collection public
                </label>
              </div>
              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Create Collection
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Favorites Section */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Heart className="h-6 w-6 text-red-500" />
            <h2 className="text-2xl font-bold text-gray-900">My Favorites</h2>
            <span className="bg-red-100 text-red-800 text-sm px-2 py-1 rounded-full">
              {favorites.length}
            </span>
          </div>
          
          {favorites.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sampleRecipes
                .filter(recipe => favorites.includes(recipe.id))
                .map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    onToggleFavorite={toggleFavorite}
                    isFavorite={true}
                  />
                ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg p-8 text-center">
              <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No favorites yet
              </h3>
              <p className="text-gray-600 mb-4">
                Start exploring recipes and add them to your favorites
              </p>
              <Link
                to="/"
                className="text-orange-500 hover:text-orange-600 transition-colors"
              >
                Browse recipes →
              </Link>
            </div>
          )}
        </div>

        {/* Collections */}
        <div>
          <div className="flex items-center space-x-3 mb-6">
            <BookOpen className="h-6 w-6 text-orange-500" />
            <h2 className="text-2xl font-bold text-gray-900">My Collections</h2>
            <span className="bg-orange-100 text-orange-800 text-sm px-2 py-1 rounded-full">
              {collections.length}
            </span>
          </div>

          {collections.length > 0 ? (
            <div className="space-y-8">
              {collections.map((collection) => {
                const collectionRecipes = getRecipesForCollection(collection.recipes)
                return (
                  <div key={collection.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                    {/* Collection Header */}
                    <div className="p-6 border-b border-gray-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-semibold text-gray-900">
                              {collection.name}
                            </h3>
                            {collection.isPublic && (
                              <span className="flex items-center space-x-1 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                                <Users className="h-3 w-3" />
                                <span>Public</span>
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 mb-2">
                            {collection.description}
                          </p>
                          <p className="text-sm text-gray-500">
                            {collection.recipes.length} recipes • Created {new Date(collection.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => deleteCollection(collection.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Collection Recipes */}
                    <div className="p-6">
                      {collectionRecipes.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                          {collectionRecipes.map((recipe) => (
                            <RecipeCard
                              key={recipe.id}
                              recipe={recipe}
                              onToggleFavorite={toggleFavorite}
                              isFavorite={favorites.includes(recipe.id)}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                          <h4 className="text-lg font-medium text-gray-900 mb-2">
                            No recipes in this collection
                          </h4>
                          <p className="text-gray-600 mb-4">
                            Add recipes to this collection to get started
                          </p>
                          <Link
                            to="/"
                            className="text-orange-500 hover:text-orange-600 transition-colors"
                          >
                            Browse recipes →
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="bg-white rounded-lg p-8 text-center">
              <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No collections yet
              </h3>
              <p className="text-gray-600 mb-4">
                Create your first collection to organize your favorite recipes
              </p>
              <button
                onClick={() => setShowCreateForm(true)}
                className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                Create Collection
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Collections
