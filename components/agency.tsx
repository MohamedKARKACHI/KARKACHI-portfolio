"use client"

import { useEffect, useRef } from "react"
import { Lens } from "./lens"
import { Logo } from "./logo"
import { WhatsApp } from "./whatsapp"
import { useLanguage } from "@/components/language-provider"
import { clamp, useBox, useSmoothScroll } from "@/lib/motion"
import { PHONE, type Project } from "@/lib/translations"

const CONTACT_FILE = "/mmk.vcf"
// one tool for each trade, in the order of the ring
const TOOLS = ["code", "phone", "clap", "camera"]
const WORKS = ["karkachi", "bousseta", "assiya"]
const LINKS = [
  {
    name: "Instagram",
    text: "@mmk.agency1",
    href: "https://www.instagram.com/mmk.agency1",
    icon: "M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7h.01",
  },
  {
    name: "Facebook",
    text: "MMK Digital Agency",
    href: "https://www.facebook.com/profile.php?id=61598223744973",
    icon: "M14 21v-7.5h3l.5-3.5H14V7.8C14 6.7 14.5 6 15.8 6H18V3h-2.9C12.2 3 10.5 4.7 10.5 7.5V10H7.5v3.5h3V21z",
  },
  {
    name: "E-mail",
    text: "karkachimohamed045@gmail.com",
    href: "mailto:karkachimohamed045@gmail.com",
    icon: "M4.5 5.5h15A1.5 1.5 0 0 1 21 7v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V7a1.5 1.5 0 0 1 1.5-1.5zM3.5 6.5 12 13l8.5-6.5",
  },
]

export function Agency() {
  const { language, setLanguage, t } = useLanguage()
  const page = useRef<HTMLElement>(null)
  const copy = useRef<HTMLDivElement>(null)
  const trades = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const turn = useRef(-1)
  useSmoothScroll()

  useBox(trades, (box, screenHeight) => {
    const travel = box.height - stage.current!.clientHeight
    turn.current = box.top > 0 ? -clamp(box.top / screenHeight) : 4 * clamp(-box.top / Math.max(1, travel))
    page.current!.style.setProperty("--turn", turn.current.toFixed(4))
    copy.current!.toggleAttribute("inert", turn.current > -0.84)
  })

  // /c is the address of the QR code on the business card: the contact opens by itself, once
  useEffect(() => {
    if (!/^\/c$/i.test(window.location.pathname)) return
    window.history.replaceState(null, "", window.location.hostname.startsWith("mmk-agency") ? "/" : "/agency")
    window.setTimeout(() => window.location.assign(CONTACT_FILE), 1600)
  }, [])

  const projects: Project[] = t.about.projectGroups.flatMap((group) => group.items)

  return (
    <>
      <Lens turn={turn} />
      <header className="agency__bar nav__language">
        <button onClick={() => setLanguage("fr")} aria-pressed={language === "fr"} aria-label="Français">
          FR
        </button>
        <button onClick={() => setLanguage("en")} aria-pressed={language === "en"} aria-label="English">
          EN
        </button>
      </header>

      <main className="agency" ref={page}>
        <section className="focus">
          <div className="focus__lens" data-lens />
          <div className="focus__copy" ref={copy}>
            <h1>{t.agency.title}</h1>
            <p>{t.agency.text}</p>
            <div className="focus__actions">
              <WhatsApp className="button" message={t.agency.message} />
              <a className="button button--line" href={CONTACT_FILE}>
                {t.agency.save}
              </a>
            </div>
          </div>
        </section>

        <section className="trades" ref={trades}>
          <div className="trades__stage" ref={stage}>
            <div className="trades__lens" data-lens />
            <h2 className="sr-only">{t.agency.tradesTitle}</h2>
            <ul>
              {t.agency.trades.map((trade, i) => (
                <li key={trade.name} style={{ "--at": i } as React.CSSProperties}>
                  <img src={`/agency/${TOOLS[i]}.webp`} alt="" />
                  <div>
                    <h3>{trade.name}</h3>
                    <p>{trade.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="live">
          <h2>{t.agency.works}</h2>
          <div className="live__list">
            {WORKS.map((picture) => {
              const project = projects.find((item) => item.picture === picture)!
              return (
                <article key={picture}>
                  <div className="live__stage">
                    <img className="live__cover" src={`/projects/${picture}.webp`} alt="" loading="lazy" />
                    <img
                      className="live__phone"
                      src={`/projects/${picture}-1.webp`}
                      alt={project.title}
                      loading="lazy"
                    />
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="live__links">
                    <a href={project.website} target="_blank" rel="noopener noreferrer">
                      {t.about.website} <span aria-hidden>↗</span>
                    </a>
                    {project.appStore && (
                      <a href={project.appStore} target="_blank" rel="noopener noreferrer">
                        App Store <span aria-hidden>↗</span>
                      </a>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="reach">
          <div className="reach__lens" data-lens />
          <div className="reach__copy">
            <h2>{t.agency.contact}</h2>
            <WhatsApp className="reach__phone" message={t.agency.message}>
              {PHONE}
            </WhatsApp>
            <ul>
              {LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={`${link.name} ${link.text}`}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden>
                      <path d={link.icon} />
                    </svg>
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
            <a className="button" href={CONTACT_FILE}>
              {t.agency.save}
            </a>
          </div>
        </section>
      </main>

      <footer className="agency__end">
        <Logo />
        <p>Inspired by you</p>
      </footer>
    </>
  )
}
