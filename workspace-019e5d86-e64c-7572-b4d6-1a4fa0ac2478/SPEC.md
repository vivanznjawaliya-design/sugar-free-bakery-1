# Sugar Free Bakery — Specification

## 1. Concept & Vision

A premium Gen-Z bakery brand that treats sugar-free desserts like emotional support objects. The website embodies "luxurious minimalism meets internet humor" — think Apple meets Tumblr circa 2024, with a lavender color palette that feels like a Pinterest board come to life. Every interaction should make users feel like they're browsing a high-end dessert studio that genuinely *gets* them. The personality is self-aware, witty, and emotionally intelligent — addressing the universal relationship between feelings and sugar cravings with grace and humor.

## 2. Design Language

### Aesthetic Direction
**"Dreamy Pastel Atelier"** — A high-fashion editorial magazine printed on soft lavender stationery. Think Aesop's minimalism collided with a Gen-Z meme page. Clean lines, generous whitespace, but punctuated by playful micro-moments (floating pastries, cheeky microcopy).

### Color Palette
| Role | Name | Hex |
|------|------|-----|
| Primary | Soft Lavender | `#E6E0F8` |
| Secondary | Deep Lavender | `#9B8FBF` |
| Accent | Warm Cream | `#FDF8F3` |
| Background | Off-White | `#FEFEFE` |
| Text Primary | Charcoal | `#2D2A32` |
| Text Secondary | Muted Lavender | `#8B7FA8` |
| Highlight | Rose Gold | `#D4A574` |
| Success | Mint | `#A8E6CF` |
| Glass Tint | `rgba(230, 224, 248, 0.7)` |

### Typography
- **Display**: `Playfair Display` (700) — Elegant, editorial headers
- **Body**: `DM Sans` (400, 500, 600) — Clean, modern readability
- **Accent**: `Caveat` — Handwritten playful annotations
- **Mono**: `JetBrains Mono` — For prices and technical elements

```css
--font-display: 'Playfair Display', Georgia, serif;
--font-body: 'DM Sans', system-ui, sans-serif;
--font-hand: 'Caveat', cursive;
--font-mono: 'JetBrains Mono', monospace;
```

### Spatial System
- Base unit: 8px
- Section padding: 120px vertical (desktop), 64px (mobile)
- Card border-radius: 24px
- Button border-radius: 999px (pill)
- Maximum content width: 1280px

### Motion Philosophy
Animations feel like "butter melting on warm bread" — smooth, organic, never jarring. 
- **Enter**: Fade + slight upward float, 600ms ease-out
- **Hover**: Scale 1.02-1.05, soft shadow lift, 300ms spring
- **Exit**: Quick fade 200ms
- **Parallax**: Subtle 0.1-0.3 depth factor
- **Micro-interactions**: Bouncy spring with overshoot

### Visual Assets
- **Icons**: Custom SVG pastries, Lucide React for UI
- **Illustrations**: Hand-drawn style floating desserts (SVG)
- **Textures**: Subtle grain overlay (noise at 3% opacity)
- **Decorative**: Floating lavender sparkles, heart particles, wave dividers

## 3. Layout & Structure

### Page Architecture

**Landing Page Flow:**
1. **Hero** — Full viewport, centered headline with floating mascot, scroll indicator
2. **Tagline Strip** — Horizontal scrolling funny taglines
3. **Featured Section** — "Mood-Based Desserts" with interactive mood selector
4. **Menu Preview** — Bento grid of best sellers with tilt cards
5. **Testimonials** — Horizontal carousel with sarcastic reviews
6. **Meme Wall** — Instagram-style grid of relatable bakery memes
7. **FAQ** — Accordion with witty answers
8. **Footer** — Minimal with newsletter signup

**Auth Page:**
- Split-screen: Left side animated illustration, Right side form
- Glassmorphism card floating centered
- Toggle between Login/Signup with smooth morph transition

### Responsive Strategy
- Desktop-first design with graceful mobile collapse
- Bento grids become single column on mobile
- Floating elements reduce on mobile for performance
- Touch-optimized tap targets (min 44px)

## 4. Features & Interactions

### Core Features

**Mood Selector:**
- 4 moods: Sad, Heartbroken, Gym Freak, Cheat Day Demon
- Each mood reveals curated desserts with funny descriptions
- Background subtly shifts hue based on selection
- Animation: Mood bubbles float and settle into selection

**Product Cards:**
- 3D tilt effect on hover (max 15deg)
- Quick add button slides up from bottom
- Price displayed in mono font
- Funny subtitle beneath product name
- Subtle glow effect on hover

**Floating AI Assistant:**
- Bottom-right chat bubble with cupcake icon
- Bouncy idle animation (breathing effect)
- Expands to chat interface with typing indicator
- Responses include dessert recommendations + humor

**Cart Interactions:**
- Add to cart: Item flies to cart icon with arc motion
- Empty cart: Cute illustration with "Your cart is lonelier than your diet" message
- Cart badge bounces on update

**Auth Flow:**
- Phone OTP: Input fields animate in sequence
- Google OAuth: Button with brand colors
- Loading state: Cupcake rotates with funny text cycle
- Success: Confetti burst + welcome message

### Micro-interactions
- Buttons: Press down effect (scale 0.98) + ripple
- Links: Underline draws from left on hover
- Cards: Lift with shadow expansion
- Images: Subtle zoom on hover (1.05 scale)
- Cursor: Custom cursor follower on desktop (lavender circle)

### Edge Cases
- **Empty menu**: "Our chefs are in an emotional state. Check back soon."
- **Cart max items**: "Your self-control is showing. (5 item limit)"
- **Auth errors**: Sarcastic error messages, never generic
- **Loading**: Rotating desserts with "Baking your results..."

## 5. Component Inventory

### Hero Section
- **Default**: Centered text block with floating croissant mascot above
- **Scroll**: Parallax layers move at different speeds
- **Mobile**: Mascot scales down, text remains centered

### Navigation Bar
- **Default**: Transparent, logo left, links center, cart + auth right
- **Scrolled**: Glassmorphism background fades in
- **Mobile**: Hamburger menu with slide-out drawer

### Product Card
- **Default**: Image, title, subtitle, price, subtle border
- **Hover**: 3D tilt, shadow lift, glow, quick-add reveals
- **Active**: Scale down press
- **Loading**: Skeleton with shimmer

### Mood Bubble
- **Default**: Circular pill with emoji + label
- **Hover**: Scale 1.1, glow
- **Selected**: Filled background, checkmark, others dim
- **Animating**: Float to position with spring

### Auth Form
- **Input Default**: Minimal border, lavender focus ring
- **Input Focus**: Border animates to full color
- **Input Error**: Red tint + shake animation
- **Button Default**: Pill shape, gradient fill
- **Button Loading**: Text replaced with rotating cupcake
- **Button Disabled**: Reduced opacity, no interactions

### Testimonial Card
- **Default**: Quote, avatar, name, rating
- **Hover**: Subtle lift

### FAQ Item
- **Collapsed**: Question + chevron right
- **Expanded**: Question + chevron rotates, answer fades in
- **Hover**: Background tint

### Chat Assistant
- **Minimized**: Floating button, bounce animation
- **Hover**: Scale 1.05, glow pulse
- **Expanded**: Chat window slides up, messages appear
- **Typing**: Three dots bounce in sequence

## 6. Technical Approach

### Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom config
- **Animation**: Framer Motion (primary), GSAP (complex sequences)
- **Auth**: Firebase Auth (Phone OTP + Google)
- **State**: Zustand for cart and UI state
- **Icons**: Lucide React

### Project Structure
```
src/
├── app/
│   ├── page.tsx           # Landing page
│   ├── layout.tsx         # Root layout
│   ├── menu/page.tsx      # Full menu
│   ├── auth/page.tsx      # Login/Signup
│   └── globals.css        # Tailwind + custom styles
├── components/
│   ├── ui/                # Reusable primitives
│   ├── sections/          # Page sections
│   ├── animations/        # Animation components
│   └── layout/            # Header, Footer, Nav
├── hooks/                 # Custom hooks
├── lib/                   # Utilities, firebase config
├── store/                 # Zustand stores
└── data/                  # Mock product data
```

### Performance Considerations
- Dynamic imports for heavy animation components
- Image optimization with next/image
- Reduced motion media query support
- Lazy load sections below fold
- Skeleton loading states

### API Design (Mock for now)
All data from local JSON for demo. Structure ready for API integration:
- `GET /api/products` → Product[]
- `GET /api/products/mood/{moodId}` → Product[]
- `POST /api/cart/add` → CartItem
- `POST /api/auth/verify-otp` → AuthResult

## 7. Content

### Funny Taglines
- "Our cakes have less sugar than your ex has red flags."
- "Sweet enough to heal emotional damage."
- "Diet-friendly. Emotionally dangerous."
- "Zero sugar. Maximum obsession."
- "Calories left the chat."
- "We put the 'ho' in wholesome."

### Product Names
| Product | Subtitle |
|---------|----------|
| Emotion Support Brownie | "Therapist-approved. Not a therapist." |
| Main Character Cheesecake | "Because you are the protagonist, babe." |
| Gym Guilt Donut | "Earned it at the gym. Ruined it with sprinkles." |
| Heartbreak Red Velvet | "He never deserved you anyway." |
| Anxiety Cookies | "Three is the new two." |
| Monday Motivation Macaron | "Survive. Thrive. Repeat." |

### Mood Descriptions
| Mood | Tagline | Color Accent |
|------|---------|--------------|
| Sad | "Comfort food for comfort soul" | Soft blue |
| Heartbroken | "Heal your heart, not your diet" | Rose pink |
| Gym Freak | "Gains require desserts. Science." | Energetic green |
| Cheat Day Demon | "You've been so good. Let go." | Golden |

### Customer Testimonials
- "This brownie made me forget my WiFi password. I was offline for 4 hours. Worth it." — @snaccident_vibes
- "I told my dietician about Sugar Free Bakery. She said 'finally someone gets it.'" — Michelle, 32
- "Ordered the Anxiety Cookies. Ate all 12. Anxious about nothing. 10/10." — @pastry_prayers