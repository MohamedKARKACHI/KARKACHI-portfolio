"use client"

import { useEffect, useRef, type RefObject } from "react"
import { drawLogo } from "./logo"
import { adaptiveScale, createScene } from "@/lib/gl"
import { clamp, ease, onFrame, wantsLessMotion } from "@/lib/motion"

// The lens of the business card, ray marched: a ring of words, a grip, a barrel, and the black hole behind the glass.
const SHADER = `#version 300 es
precision highp float;
uniform vec2 uAt, uTurn;
uniform float uSize, uTime, uPhase, uSpin, uOpen, uPick, uMark, uLong;
uniform sampler2D uLogo;
out vec4 o;

const float FAR = 7.0;
const vec3 RED = vec3(0.933, 0.145, 0.216);

float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float h31(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.07 + 3.1; a *= 0.5; } return s; }
vec3 hot(float x) {
  x = max(x, 0.0);
  vec3 c0 = vec3(0.20, 0.006, 0.016), c1 = RED, c2 = vec3(1.0, 0.60, 0.52), c3 = vec3(1.0, 0.96, 0.93);
  if (x < 0.35) return mix(c0, c1, x / 0.35);
  if (x < 0.75) return mix(c1, c2, (x - 0.35) / 0.4);
  return mix(c2, c3, min(1.0, (x - 0.75) / 0.5));
}

// a disc of the lens: its radius, its middle and half thickness along the axis, its edge rounded by e
float disc(vec2 q, float radius, float middle, float half_, float e) {
  vec2 d = vec2(q.x - radius, abs(q.y - middle) - half_) + e;
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - e;
}
// the ridges of a grip: how high they are at this angle, and the side they lean to
vec2 ridge(float a, float n) {
  float x = cos(a * n);
  return vec2(smoothstep(-0.65, -0.05, x), sin(a * n) * smoothstep(0.75, 0.1, abs(x + 0.25)));
}

// what two shapes share, their common edge softened by k
float both(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return max(a, b) + h * h * k * 0.25; }

float body(vec3 p) {
  vec2 q = vec2(length(p.xy), p.z);
  float d = both(disc(q, 1.0, -0.075, 0.075, 0.03), 0.812 + 0.45 * p.z - q.x, 0.03);   // the ring of the words, open in the middle
  d = min(d, disc(q, 0.982, -0.168, 0.022, 0.008));                              // the red line
  d = min(d, disc(q, 0.985, -0.37, 0.17, 0.014));        // the focus grip
  d = min(d, disc(q, 0.955, -1.33 - uLong * 0.5, 0.79 + uLong * 0.5, 0.03));     // the barrel
  d = min(d, disc(q, 0.98, -2.17 - uLong, 0.05, 0.02));
  d = min(d, disc(q, 0.93, -2.86 - uLong, 0.64, 0.02));
  return d;
}

// the studio: two white lamps, above and on the left, two red ones, below and on the right, a little behind the lens
float lamp(vec3 d, vec3 at) { float k = 1.0 - dot(d, at); return 1.05 * exp(-k * 17.0) + 0.20 * exp(-k * 4.0); }
vec3 studio(vec3 d) {
  float w = lamp(d, vec3(0.24, 0.79, -0.564)) + lamp(d, vec3(-0.79, -0.24, -0.564));
  float r = lamp(d, vec3(0.24, -0.79, -0.564)) + lamp(d, vec3(0.79, -0.24, -0.564));
  return vec3(1.0, 0.97, 0.95) * w + mix(vec3(1.0, 0.02, 0.035), vec3(1.0, 0.20, 0.18), smoothstep(0.5, 1.1, r)) * r * 1.9;
}

// the picture of the logo and of the words, p from -1 to 1. Its level is given by hand: beside an outline the phone guesses it wrong
vec4 drawn(vec2 p) { return textureLod(uLogo, p * 0.5 + 0.5, log2(float(textureSize(uLogo, 0).x) * 0.5 / uSize) - 0.3); }

vec2 turned(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }

// thin arcs of light around the lens, in the plane of its front
vec3 trails(vec2 p) {
  float r = length(p), a = atan(p.y, p.x) - uPhase * 0.10;
  vec2 cs = vec2(cos(a), sin(a));
  vec3 c = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    float L = float(i), x = r * (34.0 + 31.0 * L);
    float line = smoothstep(0.62, 0.92, noise(vec3(x, cs * (1.5 + L)))) * smoothstep(0.30, 0.65, noise(vec3(r * 5.0 + L * 9.0, cs * 1.4 + 4.0)));
    c += mix(RED, vec3(1.0, 0.70, 0.66), smoothstep(0.45, 0.8, noise(vec3(x * 0.6 + 3.0, cs * 0.9)))) * line;
  }
  return c * 0.75 * exp(-max(0.0, r - 1.05) * 0.9) * smoothstep(0.98, 1.10, r);
}

// what is behind the glass: the gas of the black hole turning around the pupil
vec3 gas(vec2 p) {
  float rho = length(p), a = atan(p.y, p.x);
  float r = mix(2.6, 9.0, clamp((rho - 0.40) / 0.40, 0.0, 1.0));
  float ang = a - uPhase * pow(r, -1.5) * 5.0;
  vec2 cs = vec2(cos(ang), sin(ang));
  float arcs = fbm(vec3(r * 2.6 - uPhase * 0.16, cs * 1.5));
  float fil = noise(vec3(r * 9.0 - uPhase * 0.4, cs * 2.4));
  float lanes = 0.55 + 0.45 * sin(r * 15.0 + arcs * 11.0);
  float dens = clamp(arcs * arcs * 2.9 * (0.45 + 0.55 * fil) * lanes, 0.0, 1.0);
  float side = 0.5 + 0.5 * cos(a + 2.45);                       // hotter where it comes towards us
  float I = (0.40 + 1.15 * side * side) * mix(1.25, 0.6, smoothstep(0.42, 0.78, rho));
  vec3 c = hot(I * 0.8) * dens * I * 1.7 * smoothstep(0.405, 0.44, rho);
  c += hot(0.95 * I) * exp(-pow((rho - 0.408) * 95.0, 2.0)) * 0.8;   // the ring of light around the pupil
  return c;
}

// one ray against the metal: what it sees, how much of it, the letters painted there, and whether an edge passes close by
struct Metal { vec4 c; vec4 letters; bool edge; };
Metal metal(vec3 O, vec3 D, mat3 M, float px) {
  Metal none = Metal(vec4(0.0), vec4(0.0), false);
  // only where a cylinder around the lens is crossed
  float A = max(dot(D.xy, D.xy), 1e-6), B = dot(O.xy, D.xy), H = B * B - A * (dot(O.xy, O.xy) - 1.06);
  if (H < 0.0) return none;
  float s = sqrt(H) / A, za = (0.02 - O.z) / D.z, zb = (-3.55 - uLong - O.z) / D.z;
  float t = max(max(-B / A - s, min(za, zb)), 0.0), end = min(-B / A + s, max(za, zb));
  float glass = (-0.07 - O.z) / D.z;
  if (D.z < 0.0 && length((O + D * glass).xy) < 0.781) end = min(end, glass);
  bool hit = false, close_ = false;
  float last = 1e9;
  for (int i = 0; i < 90 && t < end; i++) {
    float d = body(O + D * t);
    if (d < 0.0006) { hit = true; break; }
    if (last < px * 1.2 && d > last) close_ = true;
    last = d;
    t += d * 0.75;
  }
  if (!hit) { none.edge = close_; return none; }

  vec3 P = O + D * t;
  vec2 e = max(0.0012, px * 0.5) * vec2(1.0, -1.0);
  vec3 n = normalize(e.xyy * body(P + e.xyy) + e.yyx * body(P + e.yyx) + e.yxy * body(P + e.yxy) + e.xxx * body(P + e.xxx));
  float rad = length(P.xy), a = atan(P.y, P.x);
  vec2 cut = vec2(1.0, 0.0);
  if (P.z < -0.215 && P.z > -0.525) cut = ridge(a, 44.0);
  if (P.z < -2.24 - uLong) cut = ridge(a, 88.0);
  n = normalize(n + vec3(-P.y, P.x, 0.0) / rad * cut.y * 0.75);
  vec3 r = M * reflect(D, n);
  float face = max(0.0, -dot(n, D));
  float fres = (0.30 + 0.70 * pow(1.0 - face, 4.0)) * smoothstep(0.0, 0.22, face);
  vec3 c = vec3(0.012, 0.010, 0.011) + studio(r) * fres;
  Metal m = Metal(vec4(0.0), vec4(0.0), close_ || (P.z > -0.6 && n.z < 0.97 && n.z > 0.05));
  if (P.z > -0.151) {
    c *= n.z > 0.6 ? 0.5 : rad < 0.9 ? 0.25 : 1.0;
    if (n.z > 0.8) {
      float off = abs(atan(P.x, P.y));                             // from the mark, at the top
      m.letters = drawn(turned(P.xy, -uSpin)) * mix(1.0, mix(0.42, 1.0, exp(-pow(off / 0.62, 4.0))), uPick);
    }
  } else if (P.z > -0.192) {
    c = RED * 0.30 * face + studio(r) * (0.2 + RED) * smoothstep(0.0, 0.3, face);
  }
  c *= mix(0.06, 1.0, cut.x) * smoothstep(-3.5, -2.3, P.z + uLong);        // it sinks into the dark
  m.c = vec4(c, 1.0);
  return m;
}

void main() {
  float px = 1.0 / uSize;
  vec3 ro = vec3(0.0, 0.0, FAR);
  // the frame of the lens: w is its axis, out of the front
  vec3 w = vec3(sin(uTurn.x) * cos(uTurn.y), sin(uTurn.y), cos(uTurn.x) * cos(uTurn.y));
  vec3 u = normalize(cross(vec3(0.0, 1.0, 0.0), w)), v = cross(w, u);
  mat3 M = mat3(u, v, w);
  vec2 p2 = (gl_FragCoord.xy - uAt) * px;
  vec3 O = ro * M, D = normalize(vec3(p2, -FAR)) * M;

  // behind everything: the arcs of light, and a red breath around the lens
  vec3 col = vec3(0.0);
  vec4 print_ = vec4(0.0);
  float tp = (-0.2 - O.z) / D.z;
  if (tp > 0.0) {
    vec2 q = (O + D * tp).xy;
    col += trails(q) + RED * 0.10 * exp(-max(0.0, length(q) - 1.0) * 2.6);
  }

  // the opening of the ring: where the ray enters the glass
  vec2 g = (O + D * ((-0.07 - O.z) / D.z)).xy;
  float rg = length(g);
  if (D.z < 0.0 && rg < 0.80) {
    // the glass: the gas far behind, the blades that close, the logo on the pupil
    vec2 deep = (O + D * ((-0.42 - O.z) / D.z)).xy;
    vec3 c = gas(mix(g, deep, 0.85));
    c *= smoothstep(0.80, 0.70, length(deep));                    // the wall of the tube
    // diaphragm
    float open = uOpen * 0.98;
    float ang = atan(deep.y, deep.x) + open * 1.6, step_ = 6.28318 / 9.0;
    float k = mod(ang, step_) - 0.5 * step_;
    float straight = length(deep) * cos(k);
    float blade = smoothstep(open - px, open + px, straight);
    float idx = floor(ang / step_);
    vec3 bc = vec3(0.020, 0.016, 0.017) + 0.05 * vec3(1.0, 0.9, 0.88) * pow(0.5 + 0.5 * cos(idx * step_ - open * 1.6 - 2.2), 3.0);
    bc += RED * 0.55 * exp(-abs(straight - open) * 60.0) + vec3(0.12) * smoothstep(0.03, 0.0, abs(k + 0.5 * step_ - 0.02)) * 0.4;
    c = mix(c, bc, blade);
    vec4 logo = drawn(g) * step(rg, 0.62);
    print_ = logo * (1.0 - blade) * uMark;
    // the glass itself: a light that only grazes its edge
    vec3 n = normalize(vec3(g * 0.9, 1.0));
    c += studio(reflect(D, n) * transpose(M)) * 0.045 * smoothstep(0.35, 0.78, rg);
    c *= 1.0 - 0.75 * smoothstep(0.735, 0.79, rg);
    col = c;
  }

  // the metal in front; the pixels of an outline take four rays instead of one
  Metal m = metal(O, D, M, px);
  if (m.edge) {
    vec4 c = vec4(0.0), l = vec4(0.0);
    vec2 at = vec2(0.375, 0.125);
    for (int i = 0; i < 4; i++) {
      at = vec2(-at.y, at.x);
      Metal k = metal(O, normalize(vec3(p2 + at * px, -FAR)) * M, M, px);
      c += k.c; l += k.letters;
    }
    m.c = c * 0.25; m.letters = l * 0.25;
  }
  col = col * (1.0 - m.c.a) + m.c.rgb;
  print_ = print_ * (1.0 - m.c.a) + m.letters;

  col = clamp((col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14), 0.0, 1.0);
  col = col * (1.0 - print_.a) + print_.rgb;
  col += (h21(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.012;
  o = vec4(max(col, vec3(0.0)) + vec3(0.01, 0.005, 0.005), 1.0);
}`

const WORDS = ["MMK DIGITAL AGENCY", "DEVELOPMENT", "COMMUNITY MANAGEMENT", "VIDEOGRAPHY", "PHOTOGRAPHY"]

// The front of the lens: the logo, and the words around it, clockwise from the top, their feet towards the middle.
// stops: how far the ring turns to bring each word to the top, then the first one again.
function drawFront(family: string, size = 1536) {
  const picture = document.createElement("canvas")
  picture.width = picture.height = size
  const pen = picture.getContext("2d")!
  const logo = drawLogo(size * 0.4)
  pen.translate(size / 2, size / 2)
  pen.drawImage(logo, -logo.width / 2, -logo.height / 2)

  pen.font = `800 expanded ${size * 0.0365}px ${family}`
  const space = size * 0.0022
  const radius = size * 0.4385
  const wide = (word: string) => [...word].reduce((sum, letter) => sum + pen.measureText(letter).width + space, -space)
  const gap = (2 * Math.PI * radius - WORDS.reduce((sum, word) => sum + wide(word), 0)) / WORDS.length
  const stops: number[] = []
  let at = -wide(WORDS[0]) / 2
  const place = (draw: () => void) => {
    pen.save()
    pen.rotate(at / radius)
    draw()
    pen.restore()
  }
  WORDS.forEach((word, w) => {
    stops.push((at + wide(word) / 2) / radius)
    ;[...word].forEach((letter, l) => {
      const width = pen.measureText(letter).width
      at += width / 2
      place(() => {
        pen.fillStyle = w === 0 && l === 2 ? "#ee2537" : "#fbf6f4" // the red K of the logo
        pen.fillText(letter, -width / 2, -radius)
      })
      at += width / 2 + space
    })
    at += gap / 2 - space
    place(() => {
      pen.fillStyle = "#ee2537"
      pen.beginPath()
      pen.arc(0, -radius - size * 0.013, size * 0.006, 0, 7)
      pen.fill()
    })
    at += gap / 2
  })
  stops.push(2 * Math.PI)
  return { picture, stops }
}

const mix = (a: number, b: number, k: number) => a + (b - a) * k

// One canvas behind the whole page. The lens goes where the page keeps a place for it, the elements with data-lens:
// facing us at the top, closer while its ring turns from one trade to the next, then on its side with the contact.
// turn: -1 at the top of the page, then 0 to 4 through the four trades.
export function Lens({ turn }: { turn: RefObject<number> }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current!
    const canvas = el.querySelector("canvas")!
    const family = getComputedStyle(el).getPropertyValue("--font-archivo") || "sans-serif"
    let end: (() => void) | undefined
    let gone = false

    const start = () => {
      if (gone) return
      const { picture, stops } = drawFront(family)
      const scene = createScene(canvas, SHADER, picture)
      if (!scene) return
      const calm = wantsLessMotion()
      const phone = window.innerWidth < 760
      const scale = adaptiveScale({ base: 0.95, min: 0.5, max: 1, budget: phone ? 1.1e6 : 2.4e6 })
      const resize = () => scene.resize(...scale.size(el.clientWidth, el.clientHeight))
      const watch = new ResizeObserver(resize)
      watch.observe(el)
      resize()

      const mouse = { x: 0, y: 0, toX: 0, toY: 0 }
      const move = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return
        mouse.toX = event.clientX / window.innerWidth - 0.5
        mouse.toY = 0.5 - event.clientY / window.innerHeight
      }
      window.addEventListener("pointermove", move)

      const places = [...document.querySelectorAll("[data-lens]")]
      const placeOf = (place: Element) => {
        const box = place.getBoundingClientRect()
        return { x: box.left + box.width / 2, y: box.top + box.height / 2, size: Math.min(box.width, box.height) / 2 }
      }
      let born = 0
      let last = 0
      let time = 0
      const stop = onFrame((now) => {
        const ms = Math.min(100, now - (last || now))
        last = now
        const [top, pinned, contact] = places.map(placeOf)
        const trades = calm ? top : pinned // without motion the tools are a plain list: the lens stays at the top
        const height = el.clientHeight
        const g = turn.current ?? -1
        const near = ease(clamp(g + 1))
        let lens = {
          x: mix(top.x, trades.x, near),
          y: mix(top.y, trades.y, near),
          size: mix(top.size, trades.size, near),
          yaw: 0,
          pitch: 0,
          spin: stops.reduce((sum, stop, i) => (i && i < 5 ? mix(sum, stop, ease(clamp((g - i + 1.2) / 0.38))) : sum), 0),
          open: Math.min(...[0, 1, 2, 3].map((i) => ease(clamp((Math.abs(g - i) - 0.03) / 0.22)))),
          pick: ease(clamp(g * 2.5 + 1)),
          mark: g < 0 ? 1 : 0,
          long: 0,
        }
        const leaving = -trades.y / trades.size
        const ending = leaving > 1
        if (ending) {
          // it stands up on a phone, and lies down where there is room
          const far = clamp((contact.y - height * 0.3) / height)
          const wide = el.clientWidth > 900
          const words = places[2].nextElementSibling!.getBoundingClientRect()
          lens = {
            ...contact,
            yaw: wide ? far * 0.5 - 1.08 : 0,
            pitch: wide ? 0 : 1.12 - far * 0.5,
            spin: far * -0.9,
            open: 1,
            pick: 0,
            mark: 1,
            // the barrel is as long as what is written on it
            long: wide ? 0.15 : Math.max(0, ((words.bottom + 26 - contact.y) / contact.size - 2.28) / 0.8),
          }
        }
        // it goes dark as its centre leaves the screen, and costs nothing between two places
        const seen = clamp(1 - (ending ? (lens.y - height) / lens.size : leaving))
        canvas.style.opacity = seen.toFixed(3)
        if (!seen) return

        born ||= now
        const age = now - born
        if (age > 1000 && scale.tick(ms)) resize()
        const grown = calm ? 1 : 1 - (1 - clamp(age / 1800)) ** 4
        if (!calm) time += ms / 1000
        mouse.x += (mouse.toX - mouse.x) * 0.06
        mouse.y += (mouse.toY - mouse.y) * 0.06
        const k = canvas.width / el.clientWidth
        scene.draw({
          uAt: [lens.x * k, canvas.height - lens.y * k],
          uSize: lens.size * k,
          uTurn: [
            lens.yaw + Math.sin(time * 0.6) * 0.045 + mouse.x * 0.35 - (1 - grown) * 0.9,
            lens.pitch + Math.cos(time * 0.47) * 0.03 + mouse.y * 0.25,
          ],
          uSpin: lens.spin - (1 - grown) * 0.8,
          uOpen: lens.open * grown,
          uPick: lens.pick,
          uMark: lens.mark,
          uLong: lens.long,
          uPhase: 6 + time * 0.3,
          uTime: time,
        })
      })
      end = () => {
        stop()
        watch.disconnect()
        window.removeEventListener("pointermove", move)
      }
    }
    // the words are drawn once, so their font has to be there
    document.fonts.load(`800 expanded 40px ${family}`).then(start, start)
    return () => {
      gone = true
      end?.()
    }
  }, [turn])

  return (
    <div className="lens" ref={host} aria-hidden>
      <canvas />
    </div>
  )
}
