"use client"

import { useEffect, useState } from "react"
import { ArrowDown, Download } from "lucide-react"
import { Logo } from "./logo"
import { useLanguage } from "@/components/language-provider"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen grid lg:grid-cols-[3fr_2fr] items-center content-center gap-10 lg:gap-16 pt-28 pb-16">
      <div className="space-y-6">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "100ms" }}
        >
          <p className="text-accent text-base md:text-lg font-medium">{t.hero.greeting}</p>
        </div>

        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">KARKACHI MOHAMED</h1>
        </div>

        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-muted-foreground leading-tight">
            {t.hero.role}
          </h2>
        </div>

        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          <p className="text-lg md:text-xl text-foreground max-w-2xl leading-relaxed text-pretty mt-6">{t.hero.description}</p>
        </div>

        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "500ms" }}
        >
          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#contact"
              className="w-full sm:w-auto justify-center px-7 py-3.5 bg-primary border-2 border-primary text-primary-foreground rounded-lg hover:bg-foreground hover:border-foreground hover:text-background transition-colors duration-300 font-medium flex items-center gap-2 group"
            >
              {t.hero.contactMe}
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </a>

            <button
              onClick={() => import("@/lib/cv").then(({ downloadCV }) => downloadCV(t))}
              className="w-full sm:w-auto justify-center px-7 py-3.5 border-2 border-foreground text-foreground rounded-lg hover:bg-foreground hover:text-background transition-colors duration-300 font-medium flex items-center gap-2 group"
            >
              {t.hero.downloadCv}
              <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <Logo full className="logo-blades w-64 sm:w-80 lg:w-full mx-auto text-foreground" />
    </section>
  )
}
