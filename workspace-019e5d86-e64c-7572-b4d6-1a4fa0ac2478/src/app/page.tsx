'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TaglineStrip from '@/components/TaglineStrip'
import MoodSelector from '@/components/MoodSelector'
import Testimonials from '@/components/Testimonials'
import MemeWall from '@/components/MemeWall'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import Cart from '@/components/Cart'
import ChatAssistant from '@/components/ChatAssistant'

export default function Home() {
  return (
    <>
      <Navbar />
      <Cart />
      <main>
        <Hero />
        <TaglineStrip />
        <MoodSelector />
        <Testimonials />
        <MemeWall />
        <FAQ />
      </main>
      <Footer />
      <ChatAssistant />
    </>
  )
}