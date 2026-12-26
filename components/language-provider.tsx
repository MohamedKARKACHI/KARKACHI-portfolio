"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { translations, type Language } from "@/lib/translations"

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: typeof translations.en
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// initial: what the server writes. A page that starts in French turns to English on a phone set to neither French nor Arabic.
export function LanguageProvider({ children, initial = "en" }: { children: React.ReactNode; initial?: Language }) {
  const [language, setLanguage] = useState<Language>(initial)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("language") as Language
      if (savedLang) {
        setLanguage(savedLang)
      } else if (initial === "fr" && !/^(fr|ar)/.test(navigator.language)) {
        setLanguage("en")
      }
    }
  }, [initial])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    if (typeof window !== "undefined") {
      localStorage.setItem("language", lang)
    }
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    // Return default values if used outside provider (SSR)
    return {
      language: "en" as Language,
      setLanguage: () => {},
      t: translations.en,
    }
  }
  return context
}
