import type React from "react"
import { Archivo } from "next/font/google"
import { GeistSans } from "geist/font/sans"
import { Analytics } from "@vercel/analytics/next"
import { LanguageProvider } from "@/components/language-provider"
import "lenis/dist/lenis.css"
import "../globals.css"
import "../site.css"
import "../agency.css"

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" })

export default function AgencyLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`font-sans ${GeistSans.variable} antialiased`}>
        <LanguageProvider initial="fr">
          <div className={`site ${archivo.variable}`}>{children}</div>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
