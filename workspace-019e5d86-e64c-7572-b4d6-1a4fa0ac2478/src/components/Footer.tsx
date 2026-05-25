'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-lavender-700 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="text-3xl"
              >
                🧁
              </motion.span>
              <div>
                <span className="font-display text-xl font-bold">Sugar Free</span>
                <span className="block text-xs text-lavender-300 font-hand">bakery</span>
              </div>
            </div>
            <p className="text-lavender-300 text-sm leading-relaxed">
              Premium sugar-free desserts for emotionally complex humans. 
              Because you deserve happiness without the guilt.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-4">Menu</h4>
            <ul className="space-y-2 text-lavender-300 text-sm">
              <li><Link href="/menu" className="hover:text-white transition-colors">All Treats</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Cakes</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Cookies</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Cupcakes</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-medium mb-4">Support</h4>
            <ul className="space-y-2 text-lavender-300 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Shipping</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Returns</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-medium mb-4">Stay Sweet</h4>
            <p className="text-lavender-300 text-sm mb-4">
              Get exclusive deals and emotional support (dessert-wise).
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2 bg-lavender-600/50 rounded-full text-sm placeholder:text-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-white text-lavender-700 rounded-full text-sm font-medium hover:bg-lavender-100 transition-colors"
              >
                Join
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-lavender-600/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-lavender-400 text-sm">
            © 2024 Sugar Free Bakery. Made with less sugar and more love.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-lavender-400 text-sm">Follow us:</span>
            <div className="flex gap-3">
              {['📸', '🐦', '📘', '🎵'].map((emoji, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="text-xl hover:text-lavender-300 transition-colors"
                >
                  {emoji}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}