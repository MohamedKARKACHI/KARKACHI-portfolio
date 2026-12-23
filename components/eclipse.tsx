"use client"

import { useEffect, useRef, type RefObject } from "react"
import { adaptiveScale, createScene } from "@/lib/gl"
import { clamp, ease, onFrame, wantsLessMotion } from "@/lib/motion"
import { drawLogo, Logo } from "./logo"

// A solar eclipse, adapted from the Umbra template by uberdesigner. As the moon covers the sun the exposure opens up:
// the glare dies down, the diamond ring flashes on the jagged limb, then the corona comes out, and the logo with it.

const SHADER = `#version 300 es
precision highp float;
uniform vec2 uRes, uMoon, uMouse;
uniform float uTime, uFrac, uR, uY;
uniform sampler2D uLogo;
out vec4 o;

float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n2(p); p = p * 2.02 + 7.1; a *= 0.5; } return s; }

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 p = (uv - vec2(0.0, uY)) / uR;     // sun radius = 1
  float d = length(p);
  vec2 a = p / max(d, 0.0001);            // direction: noise read along this circle has no seam, unlike an angle
  float px = 1.0 / (uRes.y * uR);         // one pixel, to soften the edges

  // moon with a mountainous limb
  vec2 mp = p - uMoon;
  vec2 ma = mp / max(length(mp), 0.0001);
  float mr = 1.028 + (n2(ma * 9.0) - 0.5) * 0.012 + (n2(ma * 41.0) - 0.5) * 0.006;
  float inMoon = smoothstep(mr + px, mr - px, length(mp));

  // photosphere: limb darkening + granulation
  float mu = sqrt(max(0.0, 1.0 - d * d));
  float gran = 0.85 + 0.3 * fbm(p * 18.0 + uTime * 0.05);
  vec3 photo = mix(vec3(1.0, 0.28, 0.24), vec3(1.0, 0.93, 0.90), pow(mu, 0.6)) * (0.35 + 0.65 * pow(mu, 0.5)) * gran;
  float disk = smoothstep(1.0 + px, 1.0 - px, d);

  // chromosphere and prominences hug the limb
  float rim = max(0.0, d - 1.0);
  float chromo = exp(-rim * 70.0) * step(0.999, d);
  float prom = smoothstep(0.62, 0.85, fbm(a * 6.0 + vec2(0.0, rim * 18.0 - uTime * 0.08))) * exp(-rim * 14.0) * step(1.0, d);

  // corona: radial streamers, brighter near the poles' equator, slowly drifting
  float rays = fbm(a * 5.0 + vec2(0.6, uTime * 0.02));
  float fine = fbm(a * 22.0 + vec2(0.0, log(max(d, 1.0)) * 1.5 - uTime * 0.03));
  float eq = 0.55 + 0.45 * abs(a.x);
  float corona = pow(max(d, 1.0), -3.2) * (0.35 + 1.3 * rays * rays) * (0.7 + 0.6 * fine) * eq * step(1.0, d);
  corona += pow(max(d, 1.0), -7.0) * 0.8 * step(1.0, d);

  // what the camera sees, minus the moon
  vec3 sun = photo * disk * 9.0;
  vec3 halo = vec3(1.0, 0.14, 0.17) * chromo * 2.2 + vec3(1.0, 0.10, 0.12) * prom * 1.4;
  vec3 cor = mix(vec3(1.0, 0.34, 0.34), vec3(1.0, 0.86, 0.83), smoothstep(1.6, 1.0, d)) * corona * 1.1;
  vec3 scene = (sun + halo + cor) * (1.0 - inMoon);

  // the brightest visible sliver: diamond ring + Baily's beads along the limb
  vec2 dir = length(uMoon) > 0.0001 ? -normalize(uMoon) : vec2(1.0, 0.0);
  vec2 bead = dir * 1.0;
  float near = smoothstep(0.08, 0.0, uFrac) * step(0.0001, uFrac);
  float bd = length(p - bead);
  float spike = exp(-abs((p - bead).x) * 90.0) * exp(-abs((p - bead).y) * 3.0) + exp(-abs((p - bead).y) * 90.0) * exp(-abs((p - bead).x) * 3.0);
  scene += vec3(1.0, 0.9, 0.86) * near * (exp(-bd * 28.0) * 6.0 + exp(-bd * 5.0) * 0.8 + spike * 0.6);

  // glare: light scattered in air/lens in front of everything, from the visible sun
  float glare = uFrac * (exp(-max(0.0, d - 0.8) * 2.2) * 1.4 + exp(-d * 0.7) * 0.35);
  scene += vec3(1.0, 0.36, 0.33) * glare;

  // cursor: a soft warm spot, as if you held up a filter
  float md = length(uv - uMouse);
  scene += vec3(1.0, 0.25, 0.25) * exp(-md * md * 40.0) * 0.06 * (0.2 + (1.0 - uFrac));

  // auto exposure: dark adapts as the sun disappears
  float expo = 1.0 / (0.12 + uFrac * 2.6);
  vec3 col = 1.0 - exp(-scene * expo * 0.35);
  // the logo comes out on the dark side of the moon once the sun is gone
  vec2 q = mp / vec2(1.35, 0.99) + 0.5;
  vec4 logo = texture(uLogo, q) * step(abs(q.x - 0.5), 0.5) * step(abs(q.y - 0.5), 0.5);
  col += logo.rgb * inMoon * smoothstep(0.06, 0.0, uFrac);
  col += (h21(gl_FragCoord.xy + fract(uTime) * 77.0) - 0.5) * 0.014;
  o = vec4(max(col, 0.0) + vec3(0.01, 0.005, 0.005), 1.0);
}
`

// The share of the sun still in sight when the centres of sun and moon are this far apart (sun radius 1).
function uncovered(distance: number) {
  const moon = 1.028
  if (distance >= 1 + moon) return 1
  if (distance <= moon - 1) return 0
  const d2 = distance * distance
  const m2 = moon * moon
  const overlap =
    Math.acos((d2 + 1 - m2) / (2 * distance)) +
    m2 * Math.acos((d2 + m2 - 1) / (2 * distance * moon)) -
    0.5 * Math.sqrt((1 + moon - distance) * (distance + 1 - moon) * (distance - 1 + moon) * (distance + 1 + moon))
  return Math.max(0, 1 - overlap / Math.PI)
}

export function Eclipse({ travel }: { travel: RefObject<number> }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current!
    const canvas = el.querySelector("canvas")!
    const scene = createScene(canvas, SHADER, drawLogo(512))
    if (!scene) return

    const calm = wantsLessMotion()
    const scale = adaptiveScale({ base: 0.9, min: 0.5, max: 1, budget: window.innerWidth < 760 ? 9e5 : 2e6 })
    const resize = () => scene.resize(...scale.size(el.clientWidth, el.clientHeight))
    const watch = new ResizeObserver(resize)
    watch.observe(el)
    resize()

    let mouse: [number, number] = [9, 9]
    const move = (event: PointerEvent) => {
      mouse = [(event.clientX - el.clientWidth / 2) / el.clientHeight, 0.5 - event.clientY / el.clientHeight]
    }
    window.addEventListener("pointermove", move)

    let last = 0
    let time = 0
    let done = 0
    const stop = onFrame((now) => {
      const ms = Math.min(100, now - (last || now))
      last = now
      const box = el.getBoundingClientRect()
      if (box.bottom < 0 || box.top > window.innerHeight) return
      if (scale.tick(ms)) resize()
      if (!calm) time += ms / 1000
      done += ((travel.current ?? 0) - done) * (1 - Math.exp(-ms / 130))
      const moon: [number, number] = [(1 - done) * 2.35, (1 - done) * 0.45]
      // big and low at first, the sun climbs and leaves the bottom of the screen to the words
      const climb = ease(clamp((done - 0.45) / 0.5))
      scene.draw({
        uRes: [canvas.width, canvas.height],
        uMoon: moon,
        uMouse: mouse,
        uTime: time,
        uFrac: uncovered(Math.hypot(...moon)),
        uR: (box.width / box.height < 0.8 ? 0.13 : 0.16) * (1.3 - 0.3 * climb),
        uY: 0.09 * climb - 0.01,
      })
    })
    return () => {
      stop()
      watch.disconnect()
      window.removeEventListener("pointermove", move)
    }
  }, [travel])

  return (
    <div className="eclipse" ref={host} aria-hidden>
      <canvas />
      <Logo className="scene__logo" />
    </div>
  )
}
