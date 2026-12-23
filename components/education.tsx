"use client"

import { useEffect, useRef, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { clamp, onFrame, useNear } from "@/lib/motion"
import type { Project } from "@/lib/translations"

const conferences = [
  { title: "COCIA", date: "2025-04" },
  { title: "EMSISTE INNOV", date: "2025-05" },
  { title: "AISEC", date: "2025-05" },
]

export function Education() {
  const [section, near] = useNear<HTMLElement>("100% 0px")
  const preview = useRef<HTMLDivElement>(null)
  const [pointed, setPointed] = useState<string>()
  const { language, t } = useLanguage()
  const academic: { title: string; items: Project[] } = t.about.projectGroups.at(-1)!

  // the picture of the project under the cursor follows it, leaning into the movement
  useEffect(() => {
    const cursor = { x: 0, y: 0 }
    const place = { x: 0, y: 0 }
    const move = (event: PointerEvent) => Object.assign(cursor, { x: event.clientX, y: event.clientY })
    window.addEventListener("pointermove", move)
    const stop = onFrame(() => {
      const dx = cursor.x - place.x
      const dy = cursor.y - place.y
      if (Math.abs(dx) + Math.abs(dy) < 0.5) return
      place.x += dx * 0.14
      place.y += dy * 0.14
      preview.current!.style.transform = `translate3d(${place.x.toFixed(1)}px, ${place.y.toFixed(1)}px, 0) translate(-50%, -112%) rotate(${clamp(dx * 0.08, -8, 8).toFixed(1)}deg)`
    })
    return () => {
      stop()
      window.removeEventListener("pointermove", move)
    }
  }, [])

  const month = new Intl.DateTimeFormat(language, { month: "short", year: "numeric", timeZone: "UTC" })

  return (
    <section className="studies" id="education" ref={section}>
      <h2 className="title title--small">{t.nav.education}</h2>

      <h3>{t.education.degrees}</h3>
      <ul>
        {t.education.items.map(({ degree, school, field, period }) => (
          <li key={degree}>
            <b>{degree}</b>
            <span>
              {school}
              <small>{field}</small>
            </span>
            <em>{period}</em>
          </li>
        ))}
      </ul>

      <h3>{academic.title}</h3>
      <ul onPointerLeave={() => setPointed(undefined)}>
        {academic.items.map(({ title, description, technologies, website, code, picture }) => (
          <li key={title} onPointerEnter={() => setPointed(picture)}>
            <b>{title}</b>
            <span>
              {description}
              <small>{technologies.join(", ")}</small>
            </span>
            {(website || code) && (
              <a className="button button--line" href={website ?? code} target="_blank" rel="noopener noreferrer">
                {website ? t.about.website : t.about.code} <span aria-hidden>↗</span>
              </a>
            )}
          </li>
        ))}
      </ul>

      <h3>{t.education.conferences}</h3>
      <ul className="studies__row">
        {conferences.map(({ title, date }) => (
          <li key={title}>
            <b>{title}</b>
            <em>{month.format(new Date(date))}</em>
          </li>
        ))}
      </ul>

      <div className={`studies__preview ${pointed ? "is-on" : ""}`} ref={preview} aria-hidden>
        {near &&
          academic.items.map(
            ({ picture }) =>
              picture && (
                <img key={picture} src={`/projects/${picture}.webp`} alt="" className={picture === pointed ? "is-on" : ""} />
              ),
          )}
      </div>
    </section>
  )
}
