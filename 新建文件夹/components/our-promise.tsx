"use client"

export default function OurPromise() {
  const promises = [
    {
      metric: "3",
      label: "Core Needs Met (SDT)",
    },
    {
      metric: "100%",
      label: "Privacy via Local AI",
    },
    {
      metric: "24/7",
      label: "AI Coach Support",
    },
    {
      metric: "1",
      label: "Unified Ecosystem",
    },
  ]

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Headline */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-foreground leading-tight mb-4 text-balance">
            Our Promise: A Radically Better Approach to Family Wellness
          </h2>
        </div>

        {/* Four Column Layout with Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {promises.map((promise, index) => (
            <div key={index} className="flex flex-col items-center justify-start space-y-6">
              {/* Large Metric */}
              <div className="text-6xl md:text-7xl font-serif font-bold text-primary">{promise.metric}</div>
              {/* Label */}
              <div className="text-center">
                <p className="text-lg md:text-xl font-sans text-foreground leading-relaxed">{promise.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Optional divider */}
        <div className="mt-16 flex justify-center">
          <div className="separator-ornament"></div>
        </div>
      </div>
    </section>
  )
}
