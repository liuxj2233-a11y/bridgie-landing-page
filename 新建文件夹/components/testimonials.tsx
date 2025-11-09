"use client"

import Image from "next/image"

const metrics = [
  {
    number: "3",
    label: "Core Needs Met (SDT)",
  },
  {
    number: "100%",
    label: "Privacy via Local AI",
  },
  {
    number: "24/7",
    label: "AI Coach Support",
  },
  {
    number: "1",
    label: "Unified Ecosystem",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-4 sm:px-6 lg:px-8 py-24 sm:py-32 mt-0">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 rounded-sm overflow-hidden">
          <div className="relative w-full h-64 sm:h-80 md:h-96">
            <Image
              src="/images/bridgie-pal-hands.jpg"
              alt="Child's hands hugging Bridgie Pal"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-balance mb-6 text-foreground">
            Introducing Bridgié: A New Way to Grow, Together
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance font-sans leading-relaxed">
            Bridgié creates meaningful emotional connections for children, parents, and teachers.
          </p>
        </div>

        {/* Triangular Ecosystem Diagram */}
        <div className="flex justify-center">
          <svg viewBox="0 0 300 280" className="w-full max-w-md h-auto" preserveAspectRatio="xMidYMid meet">
            {/* Triangle outline */}
            <polygon
              points="150,30 280,240 20,240"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-primary/30"
            />

            {/* Corner labels */}
            <text x="150" y="55" textAnchor="middle" className="text-lg font-serif font-bold fill-primary">
              Child
            </text>
            <text x="295" y="250" textAnchor="end" className="text-lg font-serif font-bold fill-primary">
              Parent
            </text>
            <text x="5" y="250" textAnchor="start" className="text-lg font-serif font-bold fill-primary">
              Teacher
            </text>

            {/* Center connection point */}
            <circle cx="150" cy="155" r="6" className="fill-primary" />
            <text x="150" y="185" textAnchor="middle" className="text-sm font-sans fill-foreground/70">
              Bridgié
            </text>
          </svg>
        </div>

        <div className="space-y-20">
          {/* Four-Column Metric Layout */}
          <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col items-center justify-center text-center space-y-4">
                <div className="text-5xl sm:text-6xl font-serif font-bold text-primary">{metric.number}</div>
                <div className="text-base sm:text-lg font-sans text-foreground/80 leading-relaxed">{metric.label}</div>
              </div>
            ))}
          </div>

          {/* Decorative ornament */}
          <div className="flex justify-center pt-8">
            <div className="text-2xl text-primary/30">✦</div>
          </div>
        </div>
      </div>
    </section>
  )
}
