"use client"

import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-background border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* Part 1: Brand Statement (Left) */}
          <div className="space-y-6">
            {/* Logo & Brand Name */}
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center flex-shrink-0">
                <span className="text-cream font-bold text-xl font-serif">B</span>
              </div>
              <span className="font-serif font-bold text-2xl text-primary">Bridgié</span>
            </Link>

            {/* Tagline */}
            <p className="font-sans text-primary leading-relaxed max-w-sm">
              Hong Kong's first AI-powered family emotional growth companion, designed by parenting experts.
            </p>

            {/* Copyright */}
            <p className="font-sans text-accent text-sm">© 2025 Bridgié. All Rights Reserved.</p>
          </div>

          {/* Part 2: Essential Links (Right) */}
          <div className="md:text-right">
            <h4 className="font-serif font-bold text-primary mb-6">Navigate</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "#" },
                { label: "Our Mission", href: "#" },
                { label: "Contact", href: "#" },
                { label: "Join the Waitlist", href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-sans text-accent hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
