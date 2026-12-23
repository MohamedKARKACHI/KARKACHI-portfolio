"use client"

import { useEffect, useRef } from "react"
import { useLanguage } from "@/components/language-provider"
import { clamp, onFrame, seeded, useBox, useNear, wantsLessMotion } from "@/lib/motion"

const random = seeded(29)
const screens = [
  "crm-6", "quai-site", "karkachi-1", "mountain-2", "vertex-site", "bousseta-1", "vertex-1", "karkachi-site", "riad-1",
  "crm-3", "assiya-site", "mountain-1", "bousseta-2", "quai-1", "bousseta-site", "crm-2", "karkachi-2", "assiya-1",
].map((name, i, all) => ({
  name,
  wide: name.endsWith("-site"),
  angle: i * 2.4 + random() * 0.5, // the golden angle: a screen never hides the one before it
  distance: 0.68 + random() * 0.34, // from the centre, in half screens
  tilt: (random() - 0.5) * 9,
  start: (i / (all.length - 1)) * 0.76 - 0.06, // the last ones are still in flight when the page moves on
}))

// Pinned: the screens are born at the centre, out of nothing, and fly past the viewer as the page scrolls.
export function Tunnel() {
  const [section, near] = useNear<HTMLElement>("120% 0px")
  const stage = useRef<HTMLDivElement>(null)
  const { t } = useLanguage()

  useBox(section, (box) => {
    const screenHeight = stage.current!.clientHeight
    const progress = clamp(-box.top / Math.max(1, box.height - screenHeight))
    const dark = clamp(progress / 0.1)
    stage.current!.style.setProperty("--dark", dark.toFixed(3))
    stage.current!.querySelectorAll<HTMLElement>("img").forEach((img, i) => {
      const { angle, distance, tilt, start } = screens[i]
      const flight = (progress - start) / 0.4
      if (flight <= 0 || flight >= 1) {
        img.style.visibility = "hidden"
        return
      }
      const x = Math.cos(angle) * distance * box.width * 0.5
      const y = Math.sin(angle) * distance * screenHeight * 0.5
      const appear = clamp(flight / 0.22) ** 2
      const leave = 1 - clamp((flight - 0.8) / 0.2)
      img.style.visibility = "visible"
      img.style.opacity = (appear * leave * dark).toFixed(3)
      img.style.zIndex = String(Math.round(flight * 100))
      img.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${(flight * 3300 - 2600).toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`
    })
  })

  return (
    <section className="tunnel" ref={section}>
      <div className="tunnel__stage" ref={stage}>
        <Stars />
        <div className="tunnel__space" aria-hidden>
          {screens.map(({ name, wide }) => (
            <img key={name} src={near ? `/projects/${name}.webp` : undefined} alt="" className={wide ? "is-wide" : ""} />
          ))}
        </div>
        <p className="tunnel__text">
          <b>{t.tunnel.title}</b> {t.tunnel.text}
        </p>
      </div>
    </section>
  )
}

// Stars rushing out of the same point. They never stop, and stretch into streaks while the page scrolls.
function Stars() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (wantsLessMotion()) return
    const el = canvas.current!
    const pen = el.getContext("2d")!
    const stars = Array.from({ length: 260 }, (_, i) => ({
      angle: Math.random() * 6.283,
      away: 0.03 + Math.random() * 0.5, // from the axis of the flight
      depth: Math.random(),
      color: i % 5 < 2 ? "#ff5a62" : "#f7efec",
    }))
    let last = 0
    let scrolled = window.scrollY
    let speed = 0
    return onFrame((now) => {
      const seconds = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      const travelled = Math.abs(window.scrollY - scrolled)
      scrolled = window.scrollY
      const { width, height, top, bottom } = el.getBoundingClientRect()
      if (bottom < 0 || top > window.innerHeight || !seconds) return
      const dpr = Math.min(1.5, window.devicePixelRatio || 1)
      if (el.width !== Math.round(width * dpr) || el.height !== Math.round(height * dpr)) {
        el.width = Math.round(width * dpr)
        el.height = Math.round(height * dpr)
      }
      speed += (0.1 + Math.min(1.4, (travelled / height / seconds) * 0.45) - speed) * 0.12
      pen.setTransform(dpr, 0, 0, dpr, 0, 0)
      pen.clearRect(0, 0, width, height)
      pen.lineCap = "round"
      const reach = Math.max(width, height)
      for (const star of stars) {
        star.depth -= speed * seconds
        if (star.depth <= 0.04) star.depth += 0.96
        const x = Math.cos(star.angle) * star.away * reach
        const y = Math.sin(star.angle) * star.away * reach
        const front = 0.18 / star.depth
        const back = 0.18 / (star.depth + 0.004 + speed * 0.05)
        pen.globalAlpha = clamp((1 - star.depth) * 1.6) * 0.85
        pen.strokeStyle = star.color
        pen.lineWidth = Math.min(2.6, 0.5 + front * 0.5)
        pen.beginPath()
        pen.moveTo(width / 2 + x * back, height / 2 + y * back)
        pen.lineTo(width / 2 + x * front, height / 2 + y * front)
        pen.stroke()
      }
    })
  }, [])

  return <canvas className="tunnel__stars" ref={canvas} aria-hidden />
}
