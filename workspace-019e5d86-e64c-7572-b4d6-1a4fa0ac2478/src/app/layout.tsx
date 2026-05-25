import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sugar Free Bakery | Premium Desserts, Zero Guilt',
  description: 'Luxurious sugar-free desserts that understand your emotional needs. Diet-friendly. Emotionally dangerous.',
  keywords: 'bakery, sugar-free, premium desserts, guilt-free, luxury bakery, Gen-Z bakery',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-lavender-50">
        {children}
      </body>
    </html>
  )
}