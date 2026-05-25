import { Product } from '@/store'

export const products: Product[] = [
  {
    id: 'emotion-support-brownie',
    name: 'Emotion Support Brownie',
    subtitle: 'Therapist-approved. Not a therapist.',
    price: 8.50,
    category: 'brownies',
    mood: ['sad', 'heartbroken'],
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=400&fit=crop',
    rating: 4.9,
    calories: 180,
  },
  {
    id: 'main-character-cheesecake',
    name: 'Main Character Cheesecake',
    subtitle: 'Because you ARE the protagonist, babe.',
    price: 14.00,
    category: 'cheesecake',
    mood: ['heartbroken', 'cheat-day'],
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=400&fit=crop',
    rating: 4.8,
    calories: 320,
  },
  {
    id: 'gym-guilt-donut',
    name: 'Gym Guilt Donut',
    subtitle: 'Earned it at the gym. Ruined it with sprinkles.',
    price: 5.50,
    category: 'donuts',
    mood: ['gym-freak'],
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=400&fit=crop',
    rating: 4.7,
    calories: 280,
  },
  {
    id: 'heartbreak-red-velvet',
    name: 'Heartbreak Red Velvet',
    subtitle: 'He never deserved you anyway.',
    price: 9.00,
    category: 'cakes',
    mood: ['heartbroken', 'sad'],
    image: 'https://images.unsplash.com/photo-1582664499701-帥01f9c8e82e?w=400&h=400&fit=crop',
    rating: 4.9,
    calories: 350,
  },
  {
    id: 'anxiety-cookies',
    name: 'Anxiety Cookies',
    subtitle: 'Three is the new two.',
    price: 7.00,
    category: 'cookies',
    mood: ['sad', 'anxious'],
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=400&fit=crop',
    rating: 4.6,
    calories: 150,
  },
  {
    id: 'monday-motivation-macaron',
    name: 'Monday Motivation Macaron',
    subtitle: 'Survive. Thrive. Repeat.',
    price: 6.00,
    category: 'macarons',
    mood: ['gym-freak', 'cheat-day'],
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&h=400&fit=crop',
    rating: 4.8,
    calories: 120,
  },
  {
    id: 'self-care-tart',
    name: 'Self Care Tart',
    subtitle: 'You deserve this. Period.',
    price: 11.00,
    category: 'tarts',
    mood: ['heartbroken', 'sad'],
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=400&fit=crop',
    rating: 4.9,
    calories: 240,
  },
  {
    id: 'procrastination-cupcake',
    name: 'Procrastination Cupcake',
    subtitle: 'Deadline? What deadline?',
    price: 5.00,
    category: 'cupcakes',
    mood: ['sad', 'anxious'],
    image: 'https://images.unsplash.com/photo-2353507606-28cf1cf9e5a9?w=400&h=400&fit=crop',
    rating: 4.7,
    calories: 200,
  },
  {
    id: 'detox-paradise-cake',
    name: 'Detox Paradise Cake',
    subtitle: 'Clean eating meets clean vibes.',
    price: 12.00,
    category: 'cakes',
    mood: ['gym-freak'],
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop',
    rating: 4.5,
    calories: 180,
  },
]

export const categories = [
  { id: 'all', name: 'All Treats', emoji: '✨' },
  { id: 'cakes', name: 'Cakes', emoji: '🎂' },
  { id: 'brownies', name: 'Brownies', emoji: '🟫' },
  { id: 'cookies', name: 'Cookies', emoji: '🍪' },
  { id: 'cupcakes', name: 'Cupcakes', emoji: '🧁' },
  { id: 'macarons', name: 'Macarons', emoji: '💜' },
  { id: 'donuts', name: 'Donuts', emoji: '🍩' },
  { id: 'tarts', name: 'Tarts', emoji: '🥧' },
]

export const moods = [
  { id: 'sad', label: 'Sad', emoji: '😢', description: 'Comfort food for comfort soul', color: '#A8D8EA' },
  { id: 'heartbroken', label: 'Heartbroken', emoji: '💔', description: 'Heal your heart, not your diet', color: '#FFB6C1' },
  { id: 'gym-freak', label: 'Gym Freak', emoji: '💪', description: 'Gains require desserts. Science.', color: '#A8E6CF' },
  { id: 'cheat-day', label: 'Cheat Day Demon', emoji: '😈', description: "You've been so good. Let go.", color: '#FFD700' },
]

export const testimonials = [
  {
    id: 1,
    quote: "This brownie made me forget my WiFi password. I was offline for 4 hours. Worth it.",
    name: '@snaccident_vibes',
    rating: 5,
  },
  {
    id: 2,
    quote: "I told my dietician about Sugar Free Bakery. She said 'finally someone gets it.'",
    name: 'Michelle, 32',
    rating: 5,
  },
  {
    id: 3,
    quote: "Ordered the Anxiety Cookies. Ate all 12. Anxious about nothing. 10/10.",
    name: '@pastry_prayers',
    rating: 5,
  },
  {
    id: 4,
    quote: "My therapist now recommends this place by name. That's not a joke.",
    name: 'Sarah K.',
    rating: 5,
  },
  {
    id: 5,
    quote: "Main Character Cheesecake helped me survive my ex's wedding. Iconic.",
    name: '@divorce_cake',
    rating: 5,
  },
]

export const funnyTaglines = [
  "Our cakes have less sugar than your ex has red flags.",
  "Sweet enough to heal emotional damage.",
  "Diet-friendly. Emotionally dangerous.",
  "Zero sugar. Maximum obsession.",
  "Calories left the chat.",
  "We put the 'ho' in wholesome.",
  "Dessert so good, you'll forgive your past.",
  "Less sugar. Same drama.",
  "Your diet called. It wants to swap.",
  "Finally, dessert that's emotionally available.",
]

export const faqs = [
  {
    question: "Is it really sugar-free?",
    answer: "We use natural sweeteners that won't make your dentist rich. Your secret's safe with us.",
  },
  {
    question: "Will I fail my diet?",
    answer: "Our desserts are nutritionally balanced. Your willpower? That's on you, bestie.",
  },
  {
    question: "Why so fancy?",
    answer: "Because you deserve dessert that knows its worth. You put on pants today. Celebrate.",
  },
  {
    question: "Do you deliver?",
    answer: "Yes. Same-day delivery because emotional emergencies wait for no one.",
  },
  {
    question: "Can I eat these and lose weight?",
    answer: "We're not your gym membership. But we ARE your reason to keep going.",
  },
  {
    question: "What's your return policy?",
    answer: "If you don't love it, we'll eat it for you. Just kidding. Or are we?",
  },
]

export const memes = [
  { id: 1, emoji: '🥺', text: 'When the brownie is sugar-free but your self-control is not' },
  { id: 2, emoji: '💅', text: 'Me: I\'m on a diet.\nAlso me: *orders 3 cakes*' },
  { id: 3, emoji: '🏃', text: 'Running to the bakery like' },
  { id: 4, emoji: '😭', text: 'My soul when the donut is finally in my mouth' },
  { id: 5, emoji: '✨', text: 'Me looking at desserts vs. me looking at my bank account' },
  { id: 6, emoji: '🙈', text: 'POV: Your diet ended on a Tuesday' },
]