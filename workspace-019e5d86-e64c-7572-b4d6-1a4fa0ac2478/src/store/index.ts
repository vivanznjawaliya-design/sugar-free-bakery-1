import { create } from 'zustand'

export interface Product {
  id: string
  name: string
  subtitle: string
  price: number
  category: string
  mood: string[]
  image: string
  rating: number
  calories: number
}

interface CartItem extends Product {
  quantity: number
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  totalItems: () => number
  totalPrice: () => number
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,
  
  addItem: (product) => {
    const items = get().items
    const existing = items.find(item => item.id === product.id)
    
    if (existing) {
      set({
        items: items.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      })
    } else {
      set({ items: [...items, { ...product, quantity: 1 }] })
    }
  },
  
  removeItem: (id) => {
    set({ items: get().items.filter(item => item.id !== id) })
  },
  
  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeItem(id)
    } else {
      set({
        items: get().items.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      })
    }
  },
  
  clearCart: () => set({ items: [] }),
  
  toggleCart: () => set({ isOpen: !get().isOpen }),
  
  totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
  
  totalPrice: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
}))

interface UIStore {
  selectedMood: string | null
  setSelectedMood: (mood: string | null) => void
  isChatOpen: boolean
  toggleChat: () => void
}

export const useUIStore = create<UIStore>((set, get) => ({
  selectedMood: null,
  setSelectedMood: (mood) => set({ selectedMood: mood }),
  isChatOpen: false,
  toggleChat: () => set({ isChatOpen: !get().isChatOpen }),
}))