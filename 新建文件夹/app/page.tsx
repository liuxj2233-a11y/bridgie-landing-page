"use client"

import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import Testimonials from "@/components/testimonials"
import OurPromise from "@/components/our-promise"
import Pricing from "@/components/pricing"
import FinalCTA from "@/components/final-cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <Testimonials />
      <OurPromise />
      <Pricing />
      <FinalCTA />
      <Footer />
    </main>
  )
}
