"use client"

import { Fragment, useEffect, useRef, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { useNear } from "@/lib/motion"
import type { Project } from "@/lib/translations"

export function Projects() {
  const [section, near] = useNear<HTMLElement>("-25% 0px")
  const [picked, setPicked] = useState(0)
  const [shown, setShown] = useState(0)
  const swap = useRef<number>()
  const { t } = useLanguage()

  // the academic projects, last group, are listed with the studies
  const projects = t.about.projectGroups
    .slice(0, -1)
    .flatMap((group) => group.items.map((project: Project) => ({ ...project, group: group.title })))
  const project = projects[shown]

  // once the section is on screen, fetch the other pictures so a click changes them at once
  useEffect(() => {
    if (!near) return
    for (const { picture } of projects) {
      for (const name of [picture, `${picture}-1`]) new Image().src = `/projects/${name}.webp`
    }
  }, [near])

  // the phone slides back behind the picture, the project changes, the phone comes out again
  const pick = (index: number) => {
    setPicked(index)
    window.clearTimeout(swap.current)
    swap.current = window.setTimeout(() => setShown(index), 420)
  }

  return (
    <section className="work" id="projects" ref={section}>
      <h2 className="title">{t.projects.title}</h2>
      <div className="work__names">
        {projects.map(({ title, group }, i) => (
          <Fragment key={title}>
            {group !== projects[i - 1]?.group && <p>{group}</p>}
            <button aria-pressed={i === picked} onClick={() => pick(i)}>
              {title}
            </button>
          </Fragment>
        ))}
      </div>

      <div className={`work__project ${near && picked === shown ? "is-open" : ""}`}>
        <div className="work__stage">
          <img className="work__phone" src={`/projects/${project.picture}-1.webp`} alt="" loading="lazy" />
          <img
            className="work__cover"
            key={project.picture}
            src={`/projects/${project.picture}.webp`}
            alt={project.title}
            loading="lazy"
          />
        </div>
        <div className="work__info" aria-live="polite">
          <p className="work__group">{project.group}</p>
          <h3>{project.title}</h3>
          <p className="work__text">{project.description}</p>
          <ul className="work__tech">
            {project.technologies.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <div className="work__links">
            {project.appStore && (
              <a className="button" href={project.appStore} target="_blank" rel="noopener noreferrer">
                App Store <span aria-hidden>↗</span>
              </a>
            )}
            {project.website && (
              <a className="button button--line" href={project.website} target="_blank" rel="noopener noreferrer">
                {t.about.website} <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
