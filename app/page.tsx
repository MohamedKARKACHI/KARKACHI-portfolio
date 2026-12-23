"use client"

import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Education } from "@/components/education"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="max-w-[75rem] mx-auto px-6">
        <Hero />
        <About />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
