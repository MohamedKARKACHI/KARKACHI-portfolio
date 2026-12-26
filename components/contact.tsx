"use client"

import { useRef } from "react"
import { Eclipse } from "./eclipse"
import { WhatsApp } from "./whatsapp"
import { useLanguage } from "@/components/language-provider"
import { clamp, scrollPage, useBox } from "@/lib/motion"
import { PHONE } from "@/lib/translations"

// Pinned while the page scrolls: the moon slides over the sun, and the ways to write come out at totality.
export function Contact() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const travel = useRef(0)
  const { t } = useLanguage()

  useBox(section, (box) => {
    const screenHeight = stage.current!.clientHeight
    const progress = clamp(-box.top / (box.height - screenHeight))
    travel.current = clamp(progress / 0.8)
    stage.current!.style.setProperty("--dark", clamp((progress - 0.7) / 0.25).toFixed(3))
  })

  // a link reached by keyboard must be seen. The browser has just moved the page to it, so its place is read here:
  // Lenis would count from where the page was before.
  const showEnd = () =>
    scrollPage(section.current!.getBoundingClientRect().bottom + window.scrollY - window.innerHeight, 0.8)

  return (
    <section className="contact" ref={section}>
      <span className="contact__anchor" id="contact" />
      <div className="contact__stage" ref={stage}>
        <Eclipse travel={travel} />
        <p className="contact__lead">{t.contact.description}</p>
        <div className="contact__end" onFocus={(event) => event.target.matches(":focus-visible") && showEnd()}>
          <h2 className="title title--small">{t.contact.title}</h2>
          <WhatsApp className="button">{PHONE}</WhatsApp>
          <p>
            <a href="mailto:karkachimohamed045@gmail.com">karkachimohamed045@gmail.com</a>
            <a href="https://linkedin.com/in/mohamed-karkachi" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/MohamedKARKACHI" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
