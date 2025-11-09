"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

const CrisisIcon = () => (
  <svg className="w-12 h-12 text-primary" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="16" y="12" width="12" height="12" />
    <rect x="16" y="28" width="12" height="12" />
    <rect x="16" y="44" width="12" height="12" />
    <rect x="32" y="16" width="12" height="12" />
    <rect x="32" y="32" width="12" height="12" />
    <path d="M 46 48 L 52 54 M 52 48 L 46 54" />
  </svg>
)

const FirstAidIcon = () => (
  <svg className="w-12 h-12 text-primary" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="16" y="12" width="32" height="40" rx="2" />
    <path d="M 32 24 L 32 40" />
    <path d="M 24 32 L 40 32" />
    <path d="M 28 48 Q 32 52 36 48" strokeLinecap="round" />
  </svg>
)

const ConversationIcon = () => (
  <svg className="w-12 h-12 text-primary" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M 16 20 L 20 16 L 28 24 Q 32 20 36 24 L 44 16 L 48 20 L 40 32 Q 44 36 40 40 L 32 32 L 24 40 Q 20 36 24 32 Z" />
    <path d="M 36 36 L 44 44 L 40 48 Q 44 52 48 48 L 52 44 Z" />
  </svg>
)

const SeedIcon = () => (
  <svg className="w-12 h-12 text-primary" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
    <ellipse cx="32" cy="48" rx="12" ry="4" />
    <path d="M 32 48 L 32 32 Q 28 24 28 16" />
    <path d="M 32 32 L 24 28" />
    <path d="M 32 32 L 40 28" />
    <circle cx="28" cy="20" r="2" fill="currentColor" />
    <circle cx="36" cy="18" r="2" fill="currentColor" />
  </svg>
)

export default function Pricing() {
  return (
    <section id="pricing" className="px-4 sm:px-6 lg:px-8 py-32 sm:py-48 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        {/* Section headline */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-balance mb-6 text-foreground">
            Choose Your Path to a Calmer Family
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left Column: Bridgie Free */}
          <Card className="p-8 border-2 border-border bg-card rounded-sm flex flex-col">
            <h3 className="text-3xl font-serif font-bold mb-2 text-foreground">Bridgie Free</h3>
            <p className="text-foreground/70 text-sm mb-8 font-sans leading-relaxed">
              Your Essential First Aid Kit for Parenting Emergencies.
            </p>

            {/* Price */}
            <div className="mb-8">
              <span className="text-5xl font-serif font-bold text-foreground">$0</span>
            </div>

            {/* CTA Button - Secondary/Outline Style */}
            <Button
              variant="outline"
              className="w-full mb-8 rounded-sm font-sans font-semibold border-primary text-primary hover:bg-secondary bg-transparent"
            >
              Start Free
            </Button>

            {/* Features List */}
            <div className="space-y-3 flex-grow">
              <div className="flex gap-3 items-start">
                <Check className="text-primary flex-shrink-0 mt-1" size={18} />
                <span className="text-foreground/80 text-sm font-sans">Unlimited "Parent's SOS" Access</span>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="text-primary flex-shrink-0 mt-1" size={18} />
                <span className="text-foreground/80 text-sm font-sans">Real-time AI Coaching Cards</span>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="text-primary flex-shrink-0 mt-1" size={18} />
                <span className="text-foreground/80 text-sm font-sans">Basic Emotion Recognition Tools</span>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="text-primary flex-shrink-0 mt-1" size={18} />
                <span className="text-foreground/80 text-sm font-sans">Access to the Community Forum (Read-Only)</span>
              </div>
            </div>
          </Card>

          {/* Right Column: Bridgie Premium */}
          <Card className="p-8 border-2 border-primary bg-primary/10 rounded-sm flex flex-col shadow-lg md:scale-105 md:origin-left">
            {/* Most Popular Badge */}
            <div className="mb-6">
              <span className="inline-block bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-sm font-sans">
                Most Popular
              </span>
            </div>

            <h3 className="text-3xl font-serif font-bold mb-2 text-foreground">Bridgie Premium</h3>
            <p className="text-foreground/70 text-sm mb-8 font-sans leading-relaxed">
              The Complete Ecosystem for Long-Term Family Growth.
            </p>

            {/* Price */}
            <div className="mb-2">
              <span className="text-5xl font-serif font-bold text-foreground">$19.99</span>
              <span className="text-foreground/70 ml-2 text-sm font-sans">/ month</span>
            </div>
            <p className="text-foreground/60 text-xs font-sans mb-8">or $199 / year - Save 2 months</p>

            {/* CTA Button - Primary/Solid Style */}
            <Button className="w-full mb-8 rounded-sm font-sans font-semibold bg-primary hover:bg-primary/90 text-primary-foreground">
              Start Your 7-Day Free Trial
            </Button>

            {/* Features List */}
            <div className="space-y-3 flex-grow">
              <div className="flex gap-3 items-start">
                <Check className="text-primary flex-shrink-0 mt-1" size={18} />
                <span className="text-foreground/80 text-sm font-sans font-semibold">Everything in Free, PLUS:</span>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="text-primary flex-shrink-0 mt-1" size={18} />
                <span className="text-foreground/80 text-sm font-sans">Long-Term Emotional Tracking & AI Insights</span>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="text-primary flex-shrink-0 mt-1" size={18} />
                <span className="text-foreground/80 text-sm font-sans">Full "Heart-Lodge" Co-Reading Library</span>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="text-primary flex-shrink-0 mt-1" size={18} />
                <span className="text-foreground/80 text-sm font-sans">
                  AI-Powered "Difficult Conversation" Practice Gym
                </span>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="text-primary flex-shrink-0 mt-1" size={18} />
                <span className="text-foreground/80 text-sm font-sans">
                  Full Access to the Expert-Moderated Community
                </span>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="text-primary flex-shrink-0 mt-1" size={18} />
                <span className="text-foreground/80 text-sm font-sans">
                  Seamless Integration with the Bridgie Pal Hardware
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
