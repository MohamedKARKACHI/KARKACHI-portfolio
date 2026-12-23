// One fragment shader over the whole canvas, with the logo as its only texture.
const VERTEX = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`

type Uniform = number | [number, number]

export function createScene(canvas: HTMLCanvasElement, fragment: string, logo: HTMLCanvasElement) {
  // no WebGL, or the phone took the context back: the CSS picture under the canvas takes over
  const giveUp = () => {
    canvas.parentElement?.classList.add("is-static")
    return null
  }
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" })
  if (!gl) return giveUp()
  canvas.addEventListener("webglcontextlost", giveUp)

  const program = gl.createProgram()!
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader))
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return giveUp()
  gl.useProgram(program)

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const corner = gl.getAttribLocation(program, "p")
  gl.enableVertexAttribArray(corner)
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, logo)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

  const places = new Map<string, WebGLUniformLocation | null>()
  return {
    resize(width: number, height: number) {
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
    },
    draw(uniforms: Record<string, Uniform>) {
      for (const [name, value] of Object.entries(uniforms)) {
        if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name))
        const place = places.get(name)!
        if (typeof value === "number") gl.uniform1f(place, value)
        else gl.uniform2f(place, ...value)
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
  }
}

// Keeps the canvas under a pixel budget, and draws fewer pixels when frames get slow.
export function adaptiveScale({ base, min, max, budget }: Record<"base" | "min" | "max" | "budget", number>) {
  let scale = base
  let average = 16
  return {
    size(width: number, height: number): [number, number] {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const fit = Math.sqrt(budget / Math.max(1, width * height * dpr * dpr))
      const s = Math.min(max, fit, scale) * dpr
      return [Math.max(2, Math.round(width * s)), Math.max(2, Math.round(height * s))]
    },
    // true when the size has to change
    tick(ms: number) {
      average += (ms - average) * 0.05
      if (average > 26 && scale > min) {
        scale = Math.max(min, scale - 0.1)
        average = 18
        return true
      }
      if (average < 13 && scale < max) {
        scale = Math.min(max, scale + 0.05)
        average = 16
        return true
      }
      return false
    },
  }
}
