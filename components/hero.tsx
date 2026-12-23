"use client"

import { useRef } from "react"
import { BlackHole } from "./black-hole"
import { useLanguage } from "@/components/language-provider"
import { clamp, useBox } from "@/lib/motion"

// Pinned while the page scrolls: the camera dives into the black hole until its red fills the screen.
export function Hero() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const copy = useRef<HTMLDivElement>(null)
  const dive = useRef(0)
  const { t } = useLanguage()

  useBox(section, (box) => {
    const screenHeight = stage.current!.clientHeight
    dive.current = clamp(-box.top / Math.max(1, box.height - screenHeight))
    stage.current!.style.setProperty("--dive", dive.current.toFixed(4))
    copy.current!.toggleAttribute("inert", dive.current > 0.16)
  })

  return (
    <section className="hero" id="top" ref={section}>
      <div className="hero__stage" ref={stage}>
        <BlackHole dive={dive} />
        <div className="hero__shade" aria-hidden />
        <div className="hero__copy" ref={copy}>
          <h1 className="hero__name">
            <span>
              <span>Mohamed</span>
            </span>{" "}
            <span>
              <span>Karkachi</span>
            </span>
          </h1>
          <div className="hero__side">
            <p className="hero__role">{t.hero.role}</p>
            <p>{t.hero.description}</p>
            <a className="hero__certified" href="#certifications">
              <img src="/projects/oracle-medal.webp" alt="" />
              {t.hero.certified}
            </a>
            <div className="hero__actions">
              <a href="#contact" className="button">
                {t.hero.contactMe}
              </a>
              <button
                className="button button--line"
                onClick={() => import("@/lib/cv").then(({ downloadCV }) => downloadCV(t))}
              >
                {t.hero.downloadCv}
              </button>
            </div>
          </div>
        </div>
        <svg className="hero__down" viewBox="0 0 24 24" aria-hidden>
          <path d="M12 4v15m-6-6 6 6 6-6" />
        </svg>
        <div className="hero__flood" aria-hidden />
      </div>
    </section>
  )
}
