"use client"

import { useEffect, useRef, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { clamp, onFrame, useBox, useNear, wantsLessMotion } from "@/lib/motion"

// The years stay pinned on one side while the jobs scroll past on the other. The work done in a job follows it, one
// card for each part, and the dots write what the part is about.
export function Experience() {
  const [section, near] = useNear<HTMLElement>("100% 0px")
  const list = useRef<HTMLOListElement>(null)
  const [current, setCurrent] = useState(0)
  const { t } = useLanguage()
  const cards = t.about.experience.flatMap(({ works = [], mark, ...job }) => [
    { ...job, mark: mark ?? job.period.match(/\d{4}/)![0] },
    ...works,
  ])

  useBox(list, (_, screenHeight) => {
    const reading = screenHeight * (window.innerWidth < 900 ? 0.66 : 0.5)
    const distances = Array.from(list.current!.children, (card) => {
      const { top, bottom } = card.getBoundingClientRect()
      return Math.max(top - reading, reading - bottom, 0)
    })
    setCurrent(distances.indexOf(Math.min(...distances)))
  })

  return (
    <section className="jobs" id="experience" ref={section}>
      <div className="jobs__side">
        <div className="jobs__pin">
          <h2 className="title title--small">{t.nav.experience}</h2>
          <div className="jobs__frame">
            <Dots text={cards[current].mark} />
          </div>
        </div>
      </div>
      <ol className="jobs__list" ref={list}>
        {cards.map((card, i) => {
          const [story, technologies] = card.description.split(/\s*Technologies\s*:\s*/)
          return (
            <li key={i} className={`framed ${i === current ? "is-on" : ""}`}>
              {"company" in card ? (
                <>
                  <p className="jobs__period">{card.period}</p>
                  <h3>{card.company}</h3>
                  <p className="jobs__role">{card.title}</p>
                  <p>{story}</p>
                  {technologies && <p className="jobs__tech">{technologies.replace(/\.$/, "")}</p>}
                </>
              ) : (
                <>
                  <h4>{card.title}</h4>
                  <p>{story}</p>
                  <div className="jobs__screens" aria-hidden>
                    <div>
                      {card.screens.map((name) => (
                        <img
                          key={name}
                          src={near ? `/projects/${name}.webp` : undefined}
                          alt=""
                          className={name.endsWith("-site") ? "is-wide" : ""}
                        />
                      ))}
                    </div>
                  </div>
                  <dl>
                    {card.points.map(([name, detail]) => (
                      <div key={name}>
                        <dt>{name}</dt>
                        <dd>{detail}</dd>
                      </div>
                    ))}
                  </dl>
                  {card.note && <p className="jobs__note">{card.note}</p>}
                </>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

const colors = ["#8e1420", "#ee2537", "#ee2537", "#ff5a62", "#f7efec"]

// A year or a word, drawn by dots that swirl apart and gather again when it changes. The cursor pushes them away.
function Dots({ text }: { text: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const wanted = useRef(text)
  wanted.current = text

  useEffect(() => {
    const el = canvas.current!
    const pen = el.getContext("2d")!
    const calm = wantsLessMotion()
    const dots = Array.from({ length: window.innerWidth < 900 ? 2200 : 5200 }, () => ({
      x: 0, y: 0, vx: 0, vy: 0, toX: 0, toY: 0, grain: 1, wait: 0, size: 1.2 + Math.random() * 1.9, wave: Math.random() * 6.3,
    }))
    const mouse = { x: -999, y: -999 }
    let width = 0
    let height = 0
    let drawn = ""
    let last = 0

    const resize = () => {
      width = el.clientWidth
      height = el.clientHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      el.width = width * dpr
      el.height = height * dpr
      pen.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!drawn) for (const dot of dots) Object.assign(dot, { x: Math.random() * width, y: Math.random() * height })
      drawn = ""
    }
    const watch = new ResizeObserver(resize)
    watch.observe(el)
    resize()

    const gather = (now: number) => {
      // the text is written on a sheet nobody sees, then every dot is sent to a point of its ink
      const sheet = document.createElement("canvas")
      sheet.width = width
      sheet.height = height
      const ink = sheet.getContext("2d")!
      const isYear = /^\d{4}$/.test(drawn)
      const rows = !isYear ? drawn.split(" ") : width > height * 1.3 ? [drawn] : [drawn.slice(0, 2), drawn.slice(2)]
      const font = (size: number) => `800 expanded ${size}px ${getComputedStyle(el).fontFamily}`
      ink.font = font(100)
      ink.textAlign = "center"
      // the last row fills the width, the one above takes the height that is left; the two halves of a year stay equal
      let room = (0.86 * height) / 0.72
      const sizes = rows.map((row) => (94 * width) / ink.measureText(row).width)
      const least = Math.min(...sizes, room / rows.length)
      for (let i = rows.length - 1; i >= 0; i--) {
        sizes[i] = isYear ? least : Math.min(sizes[i], room / (i + 1))
        room -= sizes[i] * 1.083
      }
      let y = height / 2 - (sizes.reduce((sum, size) => sum + size * 0.78, 0) - sizes[rows.length - 1] * 0.09) / 2
      const inks = rows.map((row, i) => {
        ink.clearRect(0, 0, width, height)
        ink.font = font(sizes[i])
        y += sizes[i] * 0.69
        ink.fillText(row, width / 2, y)
        y += sizes[i] * 0.09
        const pixels = ink.getImageData(0, 0, width, height).data
        const points: number[] = []
        for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 128) points.push(i >> 2)
        return points
      })
      if (!inks.every((points) => points.length)) return
      // a small word gets finer dots, and more of them than its share of the ink, or nobody could read it
      const shares = inks.map((points) => points.length ** 0.3)
      const total = shares.reduce((sum, share) => sum + share)
      for (const dot of dots) {
        let pick = Math.random() * total
        const row = Math.max(0, shares.findIndex((share) => (pick -= share) < 0))
        const point = inks[row][Math.floor(Math.random() * inks[row].length)]
        dot.grain = clamp(sizes[row] / 110, 0.75, 1)
        dot.toX = point % width
        dot.toY = Math.floor(point / width)
        if (calm) Object.assign(dot, { x: dot.toX, y: dot.toY })
        const away = Math.atan2(dot.y - height / 2, dot.x - width / 2) + 1.2
        const force = 200 + Math.random() * 700
        dot.vx += Math.cos(away) * force
        dot.vy += Math.sin(away) * force
        dot.wait = now + Math.random() * 180
      }
    }

    const stop = onFrame((now) => {
      const seconds = Math.min(50, now - (last || now)) / 1000
      last = now
      const box = el.getBoundingClientRect()
      if (box.bottom < 0 || box.top > window.innerHeight || !width) return
      if (drawn !== wanted.current && document.fonts.status === "loaded") {
        drawn = wanted.current
        gather(now)
      }
      pen.clearRect(0, 0, width, height)
      const drag = Math.exp(-11 * seconds)
      dots.forEach((dot, i) => {
        if (!calm) {
          const pull = now > dot.wait ? 95 * seconds : 0
          const dx = dot.toX - dot.x
          const dy = dot.toY - dot.y
          dot.vx += (dx - dy * 0.35) * pull
          dot.vy += (dy + dx * 0.35) * pull
          const fromX = dot.x - mouse.x
          const fromY = dot.y - mouse.y
          const near = 1 - Math.hypot(fromX, fromY) / 85
          if (near > 0) {
            dot.vx += fromX * near * 160 * seconds
            dot.vy += fromY * near * 160 * seconds
          }
          dot.vx *= drag
          dot.vy *= drag
          dot.x += dot.vx * seconds
          dot.y += dot.vy * seconds
        }
        const color = Math.floor((i / dots.length) * colors.length)
        if (i === 0 || color !== Math.floor(((i - 1) / dots.length) * colors.length)) pen.fillStyle = colors[color]
        const sway = calm ? 0 : Math.sin(now / 700 + dot.wave) * dot.grain
        pen.fillRect(dot.x + sway, dot.y + sway * 0.6, dot.size * dot.grain, dot.size * dot.grain)
      })
    })

    const move = (event: PointerEvent) => Object.assign(mouse, { x: event.offsetX, y: event.offsetY })
    const leave = () => Object.assign(mouse, { x: -999, y: -999 })
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerleave", leave)
    return () => {
      stop()
      watch.disconnect()
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerleave", leave)
    }
  }, [])

  return <canvas ref={canvas} aria-hidden />
}
