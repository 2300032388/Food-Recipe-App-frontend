import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import RecipeDetail from './pages/RecipeDetail'
import Collections from './pages/Collections'
import SearchResults from './pages/SearchResults'
import SubmitRecipe from './pages/SubmitRecipe'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipe/:id" element={<RecipeDetail />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/submit" element={<SubmitRecipe />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
