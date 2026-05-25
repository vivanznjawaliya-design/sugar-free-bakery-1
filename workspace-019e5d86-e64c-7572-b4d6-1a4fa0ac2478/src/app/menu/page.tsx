'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Cart from '@/components/Cart'
import ChatAssistant from '@/components/ChatAssistant'
import { ProductCard } from '@/components/ProductCard'
import { products, categories } from '@/data/products'

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('popular')

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory)

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price
    if (sortBy === 'price-high') return b.price - a.price
    if (sortBy === 'rating') return b.rating - a.rating
    return 0
  })

  return (
    <>
      <Navbar />
      <Cart />
      <ChatAssistant />
      
      <main className="pt-28 pb-20 px-6 bg-lavender-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <span className="font-hand text-lg text-lavender-500">Our Sweet Menu</span>
            <h1 className="font-display text-4xl md:text-5xl text-lavender-700 mt-2">
              Dangerously Delicious
            </h1>
            <p className="text-lavender-400 mt-4 max-w-lg mx-auto">
              Every dessert is sugar-free, guilt-free, and emotionally available. 
              Choose your poison wisely.
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center gap-3 mb-8"
          >
            {categories.map((cat, i) => (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-3 rounded-full font-medium text-sm transition-all ${
                  activeCategory === cat.id
                    ? 'bg-lavender-500 text-white shadow-lavender'
                    : 'glass text-lavender-600 hover:bg-lavender-200'
                }`}
              >
                <span className="mr-1">{cat.emoji}</span>
                {cat.name}
              </motion.button>
            ))}
          </motion.div>

          {/* Sort Dropdown */}
          <div className="flex justify-end mb-8">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 glass rounded-full text-sm text-lavender-600 focus:outline-none focus:ring-2 focus:ring-lavender-300 cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* Products Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {sortedProducts.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>

          {/* Empty State */}
          {sortedProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <span className="text-6xl mb-4 block">🍪</span>
              <p className="font-hand text-xl text-lavender-500">
                Our chefs are in an emotional state. Check back soon.
              </p>
            </motion.div>
          )}

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-20 glass rounded-3xl p-8 md:p-12 text-center"
          >
            <h3 className="font-display text-2xl md:text-3xl text-lavender-700 mb-4">
              Can't Decide?
            </h3>
            <p className="text-lavender-400 mb-6 max-w-md mx-auto">
              Let our AI baker recommend the perfect dessert based on your current mood. 
              It's like therapy, but tastier.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-lavender-500 text-white rounded-full font-medium hover:bg-lavender-600 transition-colors"
            >
              Talk to Our AI Baker 🤖
            </motion.button>
          </motion.div>
        </div>
      </main>
    </>
  )
}