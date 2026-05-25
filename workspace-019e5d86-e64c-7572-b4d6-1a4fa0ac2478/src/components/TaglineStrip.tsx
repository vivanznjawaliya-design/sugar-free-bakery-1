'use client'

import { motion } from 'framer-motion'
import { funnyTaglines } from '@/data/products'

export default function TaglineStrip() {
  return (
    <section className="py-12 bg-lavender-100 overflow-hidden">
      <div className="marquee">
        <div className="marquee-content">
          {[...funnyTaglines, ...funnyTaglines].map((tagline, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-4 px-8 whitespace-nowrap"
            >
              <span className="text-2xl">✨</span>
              <span className="font-display text-lg md:text-xl text-lavender-600 italic">
                "{tagline}"
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}