"use client"

import Image from "next/image"

const struggles = [
  {
    title: "The Child's Struggle",
    description:
      "They possess complex emotions but lack the vocabulary and strategies to navigate them. Along their growth journey, they often feel confused and helpless.",
    image: "/images/child-puzzle-hands.jpg",
  },
  {
    title: "The Parent's Guilt",
    description:
      "Yearning to be a calm guide, yet often losing control under pressure, trapped in cycles of anxiety and self-blame. Deep love intertwines with immense pressure within their hearts.",
    image: "/images/parent-guilt-park.jpg",
  },
  {
    title: "The Teacher's Burden",
    description:
      "Facing the emotional needs of an entire classroom, they urgently need professional, scalable tools to support their vital work and bridge the gap between school and home.",
    image: "/images/teacher-drawing-corkboard.jpg",
  },
]

export default function Features() {
  return (
    <section id="features" className="px-4 sm:px-6 lg:px-8 py-32 sm:py-32 mb-0 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-balance mb-6 text-foreground">
            The Silent Struggle in Every Home
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance font-sans leading-relaxed">
            Bridgié understands the unique emotional challenges facing every family and provides personalized support
            and guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {struggles.map((struggle) => (
            <div key={struggle.title} className="flex flex-col h-full">
              {/* Image Box */}
              <div className="mb-6 flex-shrink-0">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden border border-stone-200">
                  <Image
                    src={struggle.image || "/placeholder.svg"}
                    alt={struggle.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Text Box with internal padding and left-aligned text */}
              <div className="p-6 sm:p-8 flex-grow">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-4 text-left">
                  {struggle.title}
                </h3>
                <p className="text-base sm:text-lg text-foreground/70 leading-relaxed font-sans text-left">
                  {struggle.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
