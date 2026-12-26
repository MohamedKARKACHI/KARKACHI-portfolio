"use client"

import { useLanguage } from "@/components/language-provider"

const conferences = [
  { title: "COCIA", date: "2025-04" },
  { title: "EMSISTE INNOV", date: "2025-05" },
  { title: "AISEC", date: "2025-05" },
]

export function Education() {
  const { language, t } = useLanguage()

  const month = new Intl.DateTimeFormat(language, { month: "short", year: "numeric", timeZone: "UTC" })

  return (
    <section className="studies" id="education">
      <h2 className="title title--small">{t.nav.education}</h2>

      <h3>{t.education.degrees}</h3>
      <ul>
        {t.education.items.map(({ degree, school, field }) => (
          <li key={degree}>
            <b>{degree}</b>
            <span>
              {school}
              <small>{field}</small>
            </span>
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
    </section>
  )
}
