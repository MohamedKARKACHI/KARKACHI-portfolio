import { useEffect, useRef, useState, type RefObject } from "react"
import Lenis from "lenis"

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
export const ease = (x: number) => x * x * (3 - 2 * x)
export const wantsLessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

// Random numbers from a seed: the server and the browser draw the same thing.
export function seeded(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// One requestAnimationFrame loop for the whole page, so everything moves on the same scroll position.
type FrameFn = (now: number) => void
const subscribers = new Set<FrameFn>()
let frame = 0

function run(now: number) {
  frame = subscribers.size ? requestAnimationFrame(run) : 0
  subscribers.forEach((fn) => fn(now))
}

export function onFrame(fn: FrameFn) {
  subscribers.add(fn)
  frame ||= requestAnimationFrame(run)
  return () => void subscribers.delete(fn)
}

let lenis: Lenis | undefined

// Wheel scrolling and menu links glide. Lenis leaves both alone for visitors who asked for less motion.
export function useSmoothScroll() {
  useEffect(() => {
    lenis = new Lenis({ lerp: 0.09, anchors: { duration: 1.4 } })
    const stop = onFrame((now) => lenis?.raf(now))
    return () => {
      stop()
      lenis?.destroy()
      lenis = undefined
    }
  }, [])
}

export function scrollPage(to: number | string, duration = 0) {
  lenis?.scrollTo(to, duration ? { duration } : { immediate: true })
}

// Runs fn with the element's box on every frame where it has moved.
export function useBox(ref: RefObject<Element>, fn: (box: DOMRect, screenHeight: number) => void) {
  const latest = useRef(fn)
  latest.current = fn
  useEffect(() => {
    let element: Element | null = null
    let place = ""
    return onFrame(() => {
      const box = ref.current?.getBoundingClientRect()
      if (!box) return
      const now = `${box.top} ${box.height} ${box.width} ${window.innerHeight}`
      if (now === place && element === ref.current) return
      place = now
      element = ref.current
      latest.current(box, window.innerHeight)
    })
  }, [ref])
}

// Turns true once the element is on screen, or within the given margin of it.
export function useNear<T extends Element>(margin = "0px") {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: margin },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [margin])
  return [ref, near] as const
}
