"use client"

import { Fragment, useEffect, useRef } from "react"
import { useLanguage } from "@/components/language-provider"
import { clamp, onFrame } from "@/lib/motion"

// The words sit in the dark. With a mouse, the cursor is the lamp; on a phone, the row being read lights up.
export function Skills() {
  const list = useRef<HTMLDListElement>(null)
  const { t } = useLanguage()

  useEffect(() => {
    const touch = window.matchMedia("(hover: none)").matches
    const lamp = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const cursor = { ...lamp }
    const move = (event: PointerEvent) => Object.assign(cursor, { x: event.clientX, y: event.clientY })
    if (!touch) window.addEventListener("pointermove", move)
    const stop = onFrame(() => {
      const el = list.current!
      const box = el.getBoundingClientRect()
      if (box.bottom < 0 || box.top > window.innerHeight) return
      if (touch) {
        for (const row of el.children as HTMLCollectionOf<HTMLElement>) {
          const { top, height } = row.getBoundingClientRect()
          const far = Math.abs(top + height / 2 - window.innerHeight / 2) / window.innerHeight
          row.style.setProperty("--lit", clamp(1.5 - far * 7).toFixed(2))
        }
        return
      }
      lamp.x += (cursor.x - lamp.x) * 0.12
      lamp.y += (cursor.y - lamp.y) * 0.12
      el.style.setProperty("--x", `${(lamp.x - box.left).toFixed(1)}px`)
      el.style.setProperty("--y", `${(lamp.y - box.top).toFixed(1)}px`)
    })
    return () => {
      stop()
      window.removeEventListener("pointermove", move)
    }
  }, [])

  return (
    <section className="skills" id="skills">
      <h2 className="title title--small">{t.nav.skills}</h2>
      <dl className="skills__list" ref={list}>
        {t.about.skillCategories.map(({ category, skills }) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd>
              {skills.map((skill) => (
                <Fragment key={skill}>
                  <span>{skill}</span>{" "}
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
