import type { Viewport } from "next"
import { Archivo } from "next/font/google"
import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Tunnel } from "@/components/tunnel"
import { Projects } from "@/components/projects"
import { MoreProjects } from "@/components/more-projects"
import { Experience } from "@/components/experience"
import { Certifications } from "@/components/certifications"
import { Skills } from "@/components/skills"
import { Education } from "@/components/education"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import "lenis/dist/lenis.css"
import "../site.css"

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" })

export const viewport: Viewport = { themeColor: "#070404" }

export default function Home() {
  return (
    <div className={`site ${archivo.variable}`}>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Tunnel />
        <Projects />
        <MoreProjects />
        <Experience />
        <Certifications />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
