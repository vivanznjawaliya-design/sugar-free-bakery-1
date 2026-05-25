'use client'

import { motion } from 'framer-motion'
import { memes } from '@/data/products'

export default function MemeWall() {
  return (
    <section className="py-24 px-6 bg-lavender-100">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-hand text-lg text-lavender-500">Relatable Content</span>
          <h2 className="font-display text-4xl md:text-5xl text-lavender-700 mt-2">
            The Meme Wall墙
          </h2>
          <p className="text-lavender-400 mt-4">
            Because dessert culture is a whole personality.
          </p>
        </motion.div>

        {/* Meme Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {memes.map((meme, i) => (
            <motion.div
              key={meme.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass rounded-3xl p-8 text-center cursor-pointer hover:shadow-lavender-lg transition-all duration-300"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl mb-4"
              >
                {meme.emoji}
              </motion.div>
              <p className="font-body text-lavender-700 whitespace-pre-line leading-relaxed">
                {meme.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="font-hand text-lg text-lavender-500">
            Follow us @sugarfreebakery for more 🍪
          </p>
        </motion.div>
      </div>
    </section>
  )
}