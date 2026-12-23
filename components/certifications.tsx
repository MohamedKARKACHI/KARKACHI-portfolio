"use client"

import { useEffect, useRef, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { clamp, ease, onFrame, scrollPage, seeded, wantsLessMotion } from "@/lib/motion"

const coursera = "https://coursera.org/verify/"
const certificates = [
  {
    title: "Oracle Certified Professional: Java SE 17 Developer",
    issuer: "Oracle",
    date: "2025-11-07",
    url: "/images/screenshot-202025-11-21-20at-2004.png",
    picture: "/projects/oracle.webp",
  },
  { title: "Introduction to Cloud Computing", issuer: "IBM", date: "2025-04-23", url: `${coursera}MBRRN2I6W975` },
  {
    title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
    issuer: "IBM",
    date: "2025-03-05",
    url: `${coursera}6WGO2LVQSGE8`,
  },
  { title: "React Basics", issuer: "Meta", date: "2024-11-13", url: `${coursera}32U4KLJGLAG4` },
  {
    title: "Introduction to Java and Object-Oriented Programming",
    issuer: "University of Pennsylvania",
    date: "2024-11-12",
    url: `${coursera}GQPRQ5X5R3KI`,
  },
  {
    title: "Software Engineering: Software Design and Project Management",
    issuer: "The Hong Kong University of Science and Technology",
    date: "2024-05-06",
    url: `${coursera}V8FYH3EU2GLD`,
  },
  { title: "The Unix Workbench", issuer: "Johns Hopkins University", date: "2024-04-19", url: `${coursera}99NUMYVKLS2Q` },
  {
    title: "Introduction à la programmation orientée objet (en C++)",
    issuer: "École Polytechnique Fédérale de Lausanne",
    date: "2023-12-12",
    url: `${coursera}H5JUWL8KLL3`,
  },
  {
    title: "Web Design for Everybody Capstone",
    issuer: "University of Michigan",
    date: "2023-12-08",
    url: `${coursera}LBV2EM5R4ZA7`,
  },
  {
    title: "Advanced Styling with Responsive Design",
    issuer: "University of Michigan",
    date: "2023-11-24",
    url: `${coursera}FQAW8PKWRB9K`,
  },
  {
    title: "Interactivity with JavaScript",
    issuer: "University of Michigan",
    date: "2023-11-10",
    url: `${coursera}R59BMLRNJK3P`,
  },
]

// Scroll inside the pinned section, in screens: the red opens from the years above, the Oracle certificate stands up,
// flies into its card at LANDING, then the wheel turns one card per STEP.
const LANDING = 2.75
const FIRST = 2.85
const STEP = 0.32
const LAST = certificates.length - 1
const EXTRA = 3 // cards borrowed from the other end, so the wheel is never empty on one side

const cardWidth = () =>
  window.innerWidth < 760
    ? Math.min(window.innerWidth * 0.44, window.innerHeight * 0.27)
    : clamp(Math.min(window.innerWidth * 0.16, window.innerHeight * 0.3), 140, 280)
const twoDigits = (n: number) => String(n).padStart(2, "0")

export function Certifications() {
  const [current, setCurrent] = useState(0)
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const flood = useRef<HTMLDivElement>(null)
  const wheel = useRef<HTMLDivElement>(null)
  const oracle = useRef<HTMLDivElement>(null)
  const paper = useRef<HTMLDivElement>(null)
  const { language, t } = useLanguage()

  // the stage, not the window: on a phone the window changes height with the address bar
  const screen = () => stage.current!.clientHeight
  const top = () => section.current!.getBoundingClientRect().top + window.scrollY
  const goTo = (index: number) =>
    scrollPage(top() + (FIRST + clamp(index, 0, LAST) * STEP) * screen(), clamp(Math.abs(index - current) * 0.12, 0.7, 1.6))

  useEffect(() => {
    let position = 0
    let last = 0
    let lean = 0
    const calm = wantsLessMotion()
    const cursor = { x: 0, y: 0 }
    const tilt = { x: 0, y: 0 }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      cursor.x = event.clientX / window.innerWidth - 0.5
      cursor.y = event.clientY / window.innerHeight - 0.5
    }
    window.addEventListener("pointermove", onMove)
    const stop = onFrame((now) => {
      const seconds = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      const height = screen()
      const width = window.innerWidth
      const box = section.current!.getBoundingClientRect()
      if (box.top > height * 1.2 || box.bottom < -height * 0.2) return
      const scrolled = -box.top / height

      const opening = ease(clamp(scrolled / 0.95))
      const years = document.querySelector(".jobs__frame")!.getBoundingClientRect()
      const x = years.left + years.width / 2
      const y = years.top + years.height / 2
      const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 2
      flood.current!.style.clipPath = opening < 1 ? `circle(${opening * reach}px at ${x}px ${y}px)` : "none"
      const rise = ease(clamp((scrolled - 0.55) / 0.8))
      const flight = ease(clamp((scrolled - LANDING + 0.65) / 0.65))
      const arrival = ease(clamp((scrolled - LANDING + 0.5) / 0.5))
      stage.current!.style.setProperty("--rise", rise.toFixed(3))
      stage.current!.style.setProperty("--flight", flight.toFixed(3))
      stage.current!.style.setProperty("--arrival", arrival.toFixed(3))
      stage.current!.toggleAttribute("inert", rise < 0.5)
      stage.current!.classList.toggle("is-landed", flight === 1)
      oracle.current!.toggleAttribute("inert", flight > 0.3)
      wheel.current!.parentElement!.toggleAttribute("inert", arrival < 0.5)

      // the wheel rests on each card, then glides to the next
      const turn = clamp((scrolled - FIRST) / STEP, 0, LAST)
      const rest = Math.floor(turn) + ease(clamp((turn - Math.floor(turn) - 0.18) / 0.64))
      const before = position
      position += (rest - position) * (1 - Math.exp(-seconds * 9))
      lean = clamp(((position - before) / Math.max(seconds, 0.001)) * 5, -8, 8)
      const front = Math.round(turn)
      setCurrent(front)

      const card = cardWidth()
      const radius = Math.max(card * 4.2, width * 0.75)
      const centre = height * (width < 760 ? 0.7 : 0.635) + radius
      Array.from(wheel.current!.children as HTMLCollectionOf<HTMLElement>, (el, place) => {
        const i = place - EXTRA
        const angle = ((i - position) * card * 1.32) / radius + (1 - arrival) * 0.35
        const left = width / 2 + Math.sin(angle) * radius
        const hidden = Math.abs(left - width / 2) > width / 2 + card * 1.2
        el.style.visibility = hidden ? "hidden" : "visible"
        if (hidden) return
        const size = 1 + clamp(1 - Math.abs(i - position)) * 0.08
        el.style.width = `${card.toFixed(1)}px`
        el.style.zIndex = String(100 - Math.round(Math.abs(i - position) * 10))
        el.style.transform = `translate3d(${left.toFixed(1)}px, ${(centre - Math.cos(angle) * radius).toFixed(1)}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(4)}rad) skewX(${(-lean).toFixed(2)}deg) scale(${size.toFixed(3)})`
      })

      // the certificate stands up from the floor, turns in the light, then drops and shrinks into the picture of its
      // card, which turns in from the side: it only follows it sideways at the end, or it would leave a phone screen
      if (flight === 1) return
      const sheet = paper.current!
      const settle = 1 - Math.exp(-seconds * 5)
      tilt.x += (cursor.x - tilt.x) * settle
      tilt.y += (cursor.y - tilt.y) * settle
      const slot = wheel.current!.children[EXTRA].firstElementChild!.getBoundingClientRect()
      const toX = slot.left + slot.width / 2 - sheet.offsetLeft - sheet.offsetWidth / 2
      const toY = slot.top + slot.height / 2 - sheet.offsetTop - sheet.offsetHeight / 2
      const still = calm ? 0 : 1 - flight
      const flown = calm ? 0 : flight
      const turnY = (clamp((scrolled - 0.55) / (LANDING - 1.2)) * 30 - 18 + tilt.x * 22) * still
      const turnX = ((1 - rise) * 68 - tilt.y * 16 + Math.sin(now / 1300) * 2) * still
      const drop = (1 - rise) * height * 0.8 * still
      const size = 1 + (slot.width / sheet.offsetWidth - 1) * flown
      sheet.style.transform = `translate3d(${(toX * flown ** 4).toFixed(1)}px, ${(toY * flown + drop).toFixed(1)}px, 0) rotateX(${turnX.toFixed(2)}deg) rotateY(${turnY.toFixed(2)}deg) scale(${size.toFixed(4)})`
      sheet.style.setProperty("--light", `${(50 + turnY * 2.4).toFixed(1)}%`)
    })
    return () => {
      stop()
      window.removeEventListener("pointermove", onMove)
    }
  }, [])

  // dragging the wheel scrolls the page under it, so the wheel, the scrollbar and the text never disagree
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null)
  const onPointerDown = (event: React.PointerEvent) => {
    if (event.button === 0) drag.current = { x: event.clientX, from: window.scrollY, moved: false }
  }
  const onPointerMove = (event: React.PointerEvent) => {
    const grab = drag.current
    if (!grab) return
    const moved = event.clientX - grab.x
    if (!grab.moved && Math.abs(moved) < 6) return
    if (!grab.moved) wheel.current!.setPointerCapture(event.pointerId)
    grab.moved = true
    scrollPage(grab.from - (moved / (cardWidth() * 1.32)) * STEP * screen())
  }
  const onPointerUp = () => {
    if (drag.current?.moved) goTo(current)
    // the click that follows a drag must not pick a card
    window.setTimeout(() => (drag.current = null))
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
      const box = section.current!.getBoundingClientRect()
      if (step && box.top < 1 && box.bottom > window.innerHeight - 1) goTo(current + step)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  const certificate = certificates[current]
  const month = (style: "short" | "long") =>
    new Intl.DateTimeFormat(language, { month: style, timeZone: "UTC" }).format(new Date(certificate.date))

  return (
    <section className="certs" ref={section} style={{ height: `${(FIRST + 1.4 + LAST * STEP) * 100}vh` }}>
      <span className="certs__anchor" id="certifications" style={{ top: "160vh" }} />
      <div className="certs__stage" ref={stage}>
        <div className="certs__flood" ref={flood} aria-hidden />
        <h2 className="certs__title">{t.nav.certifications}</h2>

        <div className="oracle" ref={oracle}>
          <h3>
            <span className="oracle__word">Oracle</span>{" "}
            <span className="oracle__rest">
              Certified Professional <small>Java SE 17 Developer</small>
            </span>
          </h3>
          <div className="oracle__paper" ref={paper}>
            <img src={certificates[0].picture} alt={certificates[0].title} />
          </div>
          <p className="oracle__text">
            {t.certifications.oracle}
            <a href={certificates[0].url} target="_blank" rel="noopener noreferrer">
              {t.certifications.verify} <span aria-hidden>↗</span>
            </a>
          </p>
        </div>

        <div>
          <div className="certs__side" aria-hidden>
            <b key={current}>{twoDigits(current + 1)}</b>
            <span>/ {certificates.length}</span>
          </div>
          <div className="certs__side certs__side--right" aria-hidden>
            <b key={current}>{certificate.date.slice(0, 4)}</b>
            <span>{month("long")}</span>
          </div>

          <div className="certs__text" key={current} aria-live="polite">
            <h3>{certificate.title}</h3>
            <p>
              {certificate.issuer}, {month("short")} {certificate.date.slice(0, 4)}
            </p>
            <a href={certificate.url} target="_blank" rel="noopener noreferrer">
              {t.certifications.verify} <span aria-hidden>↗</span>
            </a>
          </div>

          <div
            className="certs__wheel"
            ref={wheel}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            {Array.from({ length: certificates.length + EXTRA * 2 }, (_, place) => {
              const i = place - EXTRA
              const real = (i + certificates.length) % certificates.length
              return (
                <button
                  key={i}
                  className={`certs__card ${i === current ? "is-on" : ""}`}
                  aria-label={certificates[real].title}
                  aria-hidden={i !== real}
                  tabIndex={i === real ? undefined : -1}
                  onClick={() => drag.current?.moved || goTo(i)}
                >
                  {certificates[real].picture ? <img src={certificates[real].picture} alt="" /> : <Rosette seed={real + 1} />}
                  <span>{certificates[real].issuer}</span>
                </button>
              )
            })}
          </div>

          <div className="certs__arrows">
            <button onClick={() => goTo(current - 1)} disabled={current === 0} aria-label={t.certifications.previous}>
              ←
            </button>
            <button onClick={() => goTo(current + 1)} disabled={current === LAST} aria-label={t.certifications.next}>
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// The woven rosette printed on diplomas, a different one for each certificate.
function Rosette({ seed }: { seed: number }) {
  const random = seeded(seed * 97)
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden>
      {[43, 29, 15].map((radius) => {
        const petals = 9 + Math.floor(random() * 10)
        const thin = (radius * (0.25 + random() * 0.4)).toFixed(1)
        return (
          <g key={radius}>
            {Array.from({ length: petals }, (_, i) => (
              <ellipse key={i} rx={radius} ry={thin} transform={`rotate(${((180 * i) / petals).toFixed(1)})`} />
            ))}
          </g>
        )
      })}
    </svg>
  )
}
