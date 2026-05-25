'use client'

import { motion } from 'framer-motion'
import { moods, products } from '@/data/products'
import { useUIStore } from '@/store'
import { ProductCard } from './ProductCard'

export default function MoodSelector() {
  const { selectedMood, setSelectedMood } = useUIStore()

  const filteredProducts = selectedMood
    ? products.filter(p => p.mood.includes(selectedMood))
    : products

  return (
    <section id="mood" className="py-24 px-6 bg-lavender-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-hand text-lg text-lavender-500">How are you feeling?</span>
          <h2 className="font-display text-4xl md:text-5xl text-lavender-700 mt-2">
            Mood-Based Desserts
          </h2>
          <p className="text-lavender-400 mt-4 max-w-lg mx-auto">
            We match your emotional state with the perfect dessert. Science? Maybe. 
            Delicious? Absolutely.
          </p>
        </motion.div>

        {/* Mood Bubbles */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-16">
          {moods.map((mood, i) => (
            <motion.button
              key={mood.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedMood(selectedMood === mood.id ? null : mood.id)}
              className={`relative px-6 py-4 rounded-full transition-all duration-300 ${
                selectedMood === mood.id
                  ? 'scale-110'
                  : 'hover:scale-105'
              }`}
              style={{
                backgroundColor: selectedMood === mood.id ? mood.color : 'rgba(230, 224, 248, 0.5)',
                boxShadow: selectedMood === mood.id ? `0 8px 32px ${mood.color}50` : 'none',
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{mood.emoji}</span>
                <span className={`font-medium ${
                  selectedMood === mood.id ? 'text-lavender-800' : 'text-lavender-600'
                }`}>
                  {mood.label}
                </span>
              </div>
              {selectedMood === mood.id && (
                <motion.div
                  layoutId="mood-indicator"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
                  style={{ backgroundColor: mood.color }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Selected Mood Description */}
        <motion.div
          key={selectedMood}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          {selectedMood && (
            <p className="font-hand text-xl text-lavender-500">
              {moods.find(m => m.id === selectedMood)?.description}
            </p>
          )}
        </motion.div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProducts.slice(0, 6).map((product, i) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 glass rounded-full text-lavender-600 font-medium hover:bg-lavender-200 transition-colors"
          >
            View Full Menu 🍰
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}