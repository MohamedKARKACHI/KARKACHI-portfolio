"use client"

import { Fragment, useRef } from "react"
import { useLanguage } from "@/components/language-provider"
import { clamp, useBox } from "@/lib/motion"

// the pictures slipped into the text, after each of its parts
const chips = [
  [{ picture: "mohamed", alt: "Mohamed Karkachi", shape: "about__chip--photo" }],
  [{ picture: "oracle-medal", alt: "", shape: "about__chip--round" }],
  [
    { picture: "karkachi-icon", alt: "Karkachi Phone", shape: "" },
    { picture: "bousseta-icon", alt: "Bousseta Couture", shape: "" },
  ],
  [],
]

export function About() {
  const text = useRef<HTMLParagraphElement>(null)
  const { language, t } = useLanguage()

  // the words light up one after the other as the paragraph climbs the screen
  useBox(text, (box, screenHeight) => {
    const words = text.current!.querySelectorAll<HTMLElement>("span")
    const lit = clamp(((screenHeight - box.top) / (screenHeight + box.height) - 0.12) / 0.42) * words.length
    words.forEach((word, i) => word.style.setProperty("--lit", clamp(lit - i).toFixed(2)))
  })

  const words = (sentence: string) => sentence.split(" ").map((word, i) => <span key={i}>{word} </span>)

  return (
    <section className="about" id="about">
      <p className="about__text" ref={text} key={language}>
        {t.about.statement.map((part, i) => (
          <Fragment key={i}>
            {words(part)}
            {chips[i].map(({ picture, alt, shape }) => (
              <Fragment key={picture}>
                <span className={`about__chip ${shape}`}>
                  <img src={`/projects/${picture}.webp`} alt={alt} />
                </span>{" "}
              </Fragment>
            ))}
          </Fragment>
        ))}
      </p>
    </section>
  )
}
