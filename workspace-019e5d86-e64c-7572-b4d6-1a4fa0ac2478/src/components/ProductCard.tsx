'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ShoppingCart, Star, Flame } from 'lucide-react'
import { useState } from 'react'
import { Product, useCartStore } from '@/store'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const addItem = useCartStore(state => state.addItem)

  const handleAddToCart = () => {
    setIsAdding(true)
    setTimeout(() => {
      addItem(product)
      setIsAdding(false)
    }, 400)
  }

  return (
    <motion.div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="glass rounded-3xl p-6 hover:shadow-lavender-lg transition-all duration-300">
        {/* Image Container */}
        <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-lavender-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Quick Add Overlay */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center pb-4"
          >
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToCart}
              className="px-6 py-3 bg-white rounded-full flex items-center gap-2 font-medium text-lavender-700 shadow-lg"
            >
              {isAdding ? (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="text-xl"
                >
                  🧁
                </motion.span>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  Quick Add
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Rating Badge */}
          <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 rounded-full flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <span className="text-xs font-mono">{product.rating}</span>
          </div>

          {/* Low Calorie Badge */}
          {product.calories < 200 && (
            <div className="absolute top-3 right-3 px-2 py-1 bg-mint-light/90 rounded-full flex items-center gap-1">
              <Flame className="w-3 h-3 text-green-600" />
              <span className="text-xs font-mono">{product.calories} cal</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div>
          <h3 className="font-display text-lg text-lavender-700 group-hover:text-lavender-500 transition-colors">
            {product.name}
          </h3>
          <p className="font-hand text-sm text-lavender-400 mt-1">
            {product.subtitle}
          </p>
          <div className="flex items-center justify-between mt-4">
            <span className="font-mono text-lg text-lavender-600">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-xs text-lavender-300 capitalize">
              {product.category}
            </span>
          </div>
        </div>

        {/* Glow Effect on Hover */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            boxShadow: isHovered ? '0 0 40px rgba(230, 224, 248, 0.6)' : 'none',
          }}
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  )
}