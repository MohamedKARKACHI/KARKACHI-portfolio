"use client"

import { useEffect, useRef, useState } from "react"
import { Logo } from "./logo"
import { useLanguage } from "@/components/language-provider"

export function Footer() {
  const [isVisible, setIsVisible] = useState(false)
  const footerRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (footerRef.current) {
      observer.observe(footerRef.current)
    }

    return () => {
      if (footerRef.current) {
        observer.unobserve(footerRef.current)
      }
    }
  }, [])

  return (
    <footer ref={footerRef} className="relative py-8 px-6 bg-muted/30 border-t border-border">
      <div
        className={`max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="flex items-center gap-3 text-muted-foreground text-sm">
          <Logo className="h-8 w-auto text-foreground" />© Mohamed Karkachi. {t.footer.rights}
        </p>
        <p className="text-muted-foreground text-sm">
          {t.footer.builtWith}
        </p>
      </div>
    </footer>
  )
}
