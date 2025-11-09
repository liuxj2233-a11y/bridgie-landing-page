"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg font-serif">B</span>
            </div>
            <span className="font-serif font-bold text-xl hidden sm:inline text-foreground">Bridgié</span>
          </Link>

          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm font-sans font-semibold">
            Join the Waitlist
          </Button>
        </div>
      </div>
    </header>
  )
}
