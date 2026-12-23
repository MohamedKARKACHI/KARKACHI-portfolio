"use client"

import { useState } from "react"
import { Logo } from "./logo"
import { useLanguage } from "@/components/language-provider"
import { useSmoothScroll } from "@/lib/motion"

export function Navigation() {
  const [open, setOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  useSmoothScroll()

  // same order as the page
  const links = [
    { href: "#projects", label: t.nav.projects },
    { href: "#experience", label: t.nav.experience },
    { href: "#certifications", label: t.nav.certifications },
    { href: "#skills", label: t.nav.skills },
    { href: "#education", label: t.nav.education },
  ]

  return (
    <header className="nav">
      <div className="nav__bar">
        <a href="#top" className="nav__logo" aria-label="Mohamed Karkachi">
          <Logo />
        </a>
        <nav className="nav__links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav__language">
          <button onClick={() => setLanguage("en")} aria-pressed={language === "en"} aria-label="English">
            EN
          </button>
          <button onClick={() => setLanguage("fr")} aria-pressed={language === "fr"} aria-label="Français">
            FR
          </button>
        </div>
        <a href="#contact" className="nav__contact">
          {t.nav.contact}
        </a>
        <button className="nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i />
          <i />
        </button>
      </div>
      {open && (
        <nav className="nav__sheet" onClick={() => setOpen(false)}>
          {[...links, { href: "#contact", label: t.nav.contact }].map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
