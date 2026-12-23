"use client"

import { useRef } from "react"
import { Eclipse } from "./eclipse"
import { useLanguage } from "@/components/language-provider"
import { clamp, scrollPage, useBox } from "@/lib/motion"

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

  return (
    <section className="contact" ref={section}>
      <span className="contact__anchor" id="contact" />
      <div className="contact__stage" ref={stage}>
        <Eclipse travel={travel} />
        <p className="contact__lead">{t.contact.description}</p>
        <div className="contact__end" onFocus={(event) => event.target.matches(":focus-visible") && scrollPage("#contact", 0.8)}>
          <h2 className="title title--small">{t.contact.title}</h2>
          <a className="button" href="mailto:karkachimohamed045@gmail.com">
            karkachimohamed045@gmail.com
          </a>
          <p>
            <a href="tel:+212619176173">+212 619-176173</a>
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
