"use client"

import { useEffect, useState } from "react"
import { Logo } from "./logo"
import { useLanguage } from "@/components/language-provider"

export function Footer() {
  const [time, setTime] = useState("")
  const { t } = useLanguage()

  useEffect(() => {
    const clock = new Intl.DateTimeFormat("fr", { timeZone: "Africa/Casablanca", timeStyle: "medium" })
    const tick = () => setTime(clock.format(new Date()))
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <footer className="foot">
      <Logo full className="foot__logo" />
      <p className="foot__clock">
        <small>Marrakech</small>
        {time || "\u00a0"}
      </p>
      <ul className="foot__codes">
        {["WhatsApp", "LinkedIn", "GitHub"].map((site) => (
          <li key={site}>
            <img src={`/qr-${site.toLowerCase()}.svg`} alt={`QR code ${site}`} width={96} height={96} loading="lazy" />
            {site}
          </li>
        ))}
      </ul>
      <p className="foot__rights">© Mohamed Karkachi. {t.footer.rights} {t.footer.imagery}</p>
    </footer>
  )
}
