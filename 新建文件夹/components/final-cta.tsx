"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function FinalCTA() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-32 sm:py-48">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-balance mb-8 text-foreground">
            Ready to Embrace Your Bridgié Moment?
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto mb-12 text-balance leading-relaxed font-sans">
            Thousands of families have already begun their emotional growth journey. Join the waitlist and be among the
            first to experience Bridgié.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 rounded-sm font-sans font-semibold"
            >
              Join the Waitlist <ArrowRight size={18} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-secondary bg-transparent rounded-sm font-sans font-semibold"
            >
              Book a Demo
            </Button>
          </div>

          <p className="text-sm text-foreground/60 mt-10 font-sans">Completely Free • Start Now • Cancel Anytime</p>
        </div>
      </div>
    </section>
  )
}
