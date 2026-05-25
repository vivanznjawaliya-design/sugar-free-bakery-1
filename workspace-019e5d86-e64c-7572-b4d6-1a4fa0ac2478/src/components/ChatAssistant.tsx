'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'
import { useUIStore } from '@/store'

const chatMessages = [
  { id: 1, text: "Hey there! I'm your AI dessert therapist 🧁", isBot: true },
  { id: 2, text: "How are you feeling today? I have feelings too.", isBot: true },
]

export default function ChatAssistant() {
  const { isChatOpen, toggleChat } = useUIStore()
  const [messages, setMessages] = useState(chatMessages)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { id: Date.now(), text: input, isBot: false }
    setMessages([...messages, userMessage])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const responses = [
        "Ooh, I love that choice! Our Emotion Support Brownie is perfect for that 😌",
        "Based on your vibe, might I recommend the Main Character Cheesecake? You deserve it, babe.",
        "That's valid. Honestly? Everything here is good. Just pick what calls to you.",
        "Interesting. Have you tried our Cheat Day Demon donut collection? No shame here.",
        "I respect that. Our Gym Guilt Donuts have protein, so technically they're healthy. Trust.",
      ]
      const botMessage = {
        id: Date.now() + 1,
        text: responses[Math.floor(Math.random() * responses.length)],
        isBot: true,
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 bg-lavender-500 rounded-full flex items-center justify-center shadow-lavender-lg hover:bg-lavender-600 transition-colors group"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <MessageCircle className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
        </motion.div>
        
        {/* Online Indicator */}
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-1 right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"
        />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-40 w-80 sm:w-96 bg-white rounded-3xl shadow-lavender-lg overflow-hidden"
          >
            {/* Header */}
            <div className="bg-lavender-500 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  className="text-2xl"
                >
                  🧁
                </motion.div>
                <div>
                  <h3 className="text-white font-medium">Sugar AI</h3>
                  <p className="text-white/70 text-xs">Your dessert therapist</p>
                </div>
              </div>
              <button
                onClick={toggleChat}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-4 bg-lavender-50">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                      msg.isBot
                        ? 'bg-white text-lavender-700 rounded-tl-sm'
                        : 'bg-lavender-500 text-white rounded-tr-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                        className="w-2 h-2 bg-lavender-400 rounded-full"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-lavender-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Share your feelings..."
                  className="flex-1 px-4 py-3 bg-lavender-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300 placeholder:text-lavender-400"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  className="w-12 h-12 bg-lavender-500 rounded-full flex items-center justify-center text-white hover:bg-lavender-600 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}