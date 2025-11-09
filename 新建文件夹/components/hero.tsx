"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-32 sm:py-48 overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 z-0">
        <Image src="/images/hero-bg.jpg" alt="Parent and child connection" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-white/10" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-8">
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-balance leading-tight text-white drop-shadow-lg">
                Before Your Child Loses Control, Save Your Calm
              </h1>
              <p className="text-lg text-white/90 text-balance max-w-lg leading-relaxed font-sans drop-shadow-md">
                Bridgié: Hong Kong's First AI-Powered Family Emotional Growth Companion by Parenting Experts
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 rounded-sm font-sans font-semibold"
              >
                Join the Waitlist <ArrowRight size={18} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 bg-transparent rounded-sm font-sans font-semibold"
              >
                Learn More
              </Button>
            </div>

            {/* Social Proof */}
            <div className="pt-6 flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground border-2 border-white"
                  >
                    {i}
                  </div>
                ))}
              </div>
              <p className="text-sm text-white/90 font-sans drop-shadow-md">
                Joined by <span className="font-semibold">1000+ Families</span>
              </p>
            </div>
          </div>

          {/* Right Visual - Empty for image prominence */}
          <div className="hidden md:block relative h-96" />
        </div>
      </div>
    </section>
  )
}
