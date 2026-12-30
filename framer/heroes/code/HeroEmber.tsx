import { useEffect, useRef, useState, type CSSProperties } from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"

// The background is drawn live: a soft light map seen through woven glass tiles, so it stays sharp at any size.
// The tiles stand still. The light and its color move behind them, and the cursor leaves a wake of ember that flows,
// bends the light and cools back to red.
const VERTEX = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`

const FRAGMENT = `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D u_light;
uniform sampler2D u_ramp;
uniform sampler2D u_wake;
uniform vec2 u_span;
uniform vec2 u_view;
uniform vec2 u_origin;
uniform float u_step;
uniform vec3 u_mouse;
uniform float u_time;
uniform float u_amp;
uniform float u_color;
out vec4 result;

// Light maps come in two sizes: one point every 3 units, or every 6 for the light file.
// Smooth cubic lookup: x is the light, y says how far it may turn to ember.
vec2 light(vec2 at) {
  vec2 size = vec2(textureSize(u_light, 0));
  vec2 p = clamp((at + 40.0) / (size.x < 400.0 ? 6.0 : 3.0), vec2(0.0), size - 1.0);
  vec2 i = floor(p), f = p - i, g = 1.0 - f;
  vec2 w0 = g * g * g / 6.0, w1 = 2.0 / 3.0 - 0.5 * f * f * (2.0 - f);
  vec2 w3 = f * f * f / 6.0, w2 = 2.0 / 3.0 - 0.5 * g * g * (2.0 - g);
  vec2 a = w0 + w1, b = w2 + w3;
  vec2 lo = (i - 0.5 + w1 / a) / size, hi = (i + 1.5 + w3 / b) / size;
  return (texture(u_light, lo).rg * a.x + texture(u_light, vec2(hi.x, lo.y)).rg * b.x) * a.y
       + (texture(u_light, vec2(lo.x, hi.y)).rg * a.x + texture(u_light, hi).rg * b.x) * b.y;
}

// The cursor's wake: x is how much ember it left, yz is where the light is being pushed.
vec3 wake(vec2 at) {
  vec2 size = vec2(textureSize(u_wake, 0));
  vec2 p = clamp((at - u_origin) / u_span, 0.0, 1.0) * size - 0.5;
  vec2 i = floor(p), f = p - i, g = 1.0 - f;
  vec2 w0 = g * g * g / 6.0, w1 = 2.0 / 3.0 - 0.5 * f * f * (2.0 - f);
  vec2 w3 = f * f * f / 6.0, w2 = 2.0 / 3.0 - 0.5 * g * g * (2.0 - g);
  vec2 a = w0 + w1, b = w2 + w3;
  vec2 lo = (i - 0.5 + w1 / a) / size, hi = (i + 1.5 + w3 / b) / size;
  return (texture(u_wake, lo).rgb * a.x + texture(u_wake, vec2(hi.x, lo.y)).rgb * b.x) * a.y
       + (texture(u_wake, vec2(lo.x, hi.y)).rgb * a.x + texture(u_wake, hi).rgb * b.x) * b.y;
}

float lens(float p, float q) {
  float d = abs(2.0 * p);
  return 52.747 * (-0.51 * p + 0.2495 * sign(p) * pow(d, 7.05) - 0.1695 * pow(d, 6.93)) * (1.0 - 0.115 * 4.0 * q * q);
}

vec3 shade(vec2 at) {
  vec2 uv = (at - vec2(32.5, 26.4)) / 52.747;
  vec2 c = fract(uv) - 0.5;
  vec2 s = at + vec2(lens(c.x, c.y), lens(c.y, c.x));
  float t = u_time;

  // The light sways slowly, and parts like water around the cursor.
  s += u_amp * vec2(9.0 * sin(s.y * 0.011 + t * 0.6) + 6.0 * sin(s.y * 0.023 - t * 0.43 + s.x * 0.006),
                    8.0 * cos(s.x * 0.009 - t * 0.5));
  vec2 d = s - u_mouse.xy;
  float r = length(d) / 900.0;
  vec2 dir = d / max(length(d), 0.001);
  s += dir * sin(r * 38.0 - t * 5.0) * exp(-r * 5.5) * 12.0 * u_mouse.z - d * exp(-r * r * 18.0) * 0.08 * u_mouse.z;
  vec3 w = wake(mix(at, s, 0.3));
  s -= w.yz;

  vec2 m = light(s);
  float k = u_amp * u_color;
  // Ember climbs through the folds, from red to ember to peach and back.
  float rise = sin(6.2832 * (s.y / 620.0 + t / 8.0) + 1.3 * sin(s.x / 170.0 + t * 0.23));
  float body = smoothstep(0.08, 0.6, m.x);
  float l = m.x * (1.0 + k * 0.13 * sin(s.x * 0.0045 - t * 0.35 + s.y * 0.002));
  l += k * m.y * body * (0.17 * rise - 0.03);
  float h = m.y * (1.0 + k * 0.30 * (rise - 1.0));
  // Where the cursor passed, every fold heats up: dark red, red, ember, then peach on the brightest lines.
  float hot = smoothstep(0.0, 1.0, w.x);
  // Kept lower behind the copy: the left side on wide screens, the full width on phones.
  vec2 q = (at - u_origin) / u_span;
  float copy = smoothstep(0.34, 0.54, q.y) * max(smoothstep(0.74, 0.46, q.x), smoothstep(800.0, 560.0, u_span.x));
  hot *= u_color * (1.0 - 0.62 * copy);
  // It shows as folds of light, never as a flat patch.
  vec2 z = mix(at - w.yz, s, 0.45);
  float fold = 0.5 + 0.5 * sin(z.x * 0.062 + 1.4 * sin(z.x * 0.013 + 1.0) + 2.1 * sin(z.y * 0.0085 + t * 0.35) + 0.9 * sin(z.y * 0.021 - t * 0.5));
  float thin = fold * fold * fold;
  l += hot * (0.10 + 0.30 * fold + 0.52 * thin * hot) * (1.0 - 0.45 * m.x);
  h = mix(h, 1.0, min(1.0, 1.4 * hot));
  float x = (clamp(l / 1.26, 0.0, 1.0) * 127.0 + 0.5) / 128.0;
  return mix(texture(u_ramp, vec2(x, 0.25)).rgb, texture(u_ramp, vec2(x, 0.75)).rgb, clamp(h, 0.0, 1.0));
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, u_view.y - gl_FragCoord.y);
  vec3 c = 0.5 * (shade(u_origin + (px + vec2(-0.25, 0.1)) * u_step) + shade(u_origin + (px + vec2(0.25, -0.1)) * u_step));
  // A touch of grain stops the dark reds from banding.
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  result = vec4((c + n - 0.5) / 255.0, 1.0);
}`

// Color for each strength of light, dark to bright: #0A0203, #4A0A12, #D0313F, and for the lit folds #FF6A2B, #FFB88A.
const COOL = [10,2,3,12,2,3,14,2,4,16,2,4,18,2,4,20,3,5,22,3,5,24,3,6,26,3,6,28,3,7,30,4,7,32,4,8,34,4,8,36,4,8,38,4,9,40,5,9,42,5,10,44,5,10,47,6,11,49,6,12,51,6,12,53,7,13,55,7,13,58,7,14,60,8,14,62,8,15,64,8,15,66,9,16,69,9,17,71,10,17,73,10,18,76,10,18,78,11,19,81,11,20,84,12,21,86,12,22,89,13,22,92,14,23,95,14,24,98,15,25,101,16,26,104,17,27,108,18,28,111,19,29,114,20,30,117,20,31,121,21,32,124,22,34,127,23,35,131,24,36,134,25,37,138,26,38,141,28,39,144,28,41,148,30,42,151,31,43,154,32,44,157,33,45,161,34,46,164,35,47,167,36,48,170,37,50,173,38,51,176,39,52,178,40,53,181,40,54,184,41,54,186,42,55,189,43,56,191,44,57,193,44,58,195,45,59,197,46,59,199,46,60,201,47,60,202,47,61,204,48,62,205,48,62,206,48,62,207,49,63,208,49,63,208,49,63,209,49,63,209,49,63,210,49,64,210,50,64,211,50,64,211,50,64,212,50,64,212,50,64,213,50,64,213,50,65,214,50,65,214,50,65,214,50,65,215,51,65,215,51,65,216,51,65,216,51,65,216,51,66,217,51,66,217,51,66,217,51,66,218,51,66,218,51,66,218,51,66,218,52,66,219,52,66,219,52,66,219,52,66,219,52,66,220,52,66,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67,220,52,67]
const WARM = [10,2,3,11,2,3,11,2,3,12,2,3,14,2,3,15,2,4,16,2,4,18,3,4,20,3,5,22,3,5,24,3,6,26,4,6,28,4,7,31,4,7,33,4,8,36,5,8,39,5,9,41,5,10,44,6,10,47,6,11,50,7,12,54,7,13,57,8,14,60,8,14,63,8,15,67,9,16,70,9,17,73,10,18,77,10,19,81,11,20,86,12,22,91,13,24,97,14,26,103,16,28,110,17,30,116,19,33,123,21,35,130,22,38,138,24,41,145,26,44,152,28,46,159,30,49,166,32,51,173,34,54,179,36,56,185,38,58,190,40,59,195,43,61,200,44,62,204,46,63,207,48,63,210,50,63,212,52,63,214,54,63,217,56,62,219,58,62,222,59,61,224,61,61,226,63,60,228,65,59,230,67,58,232,69,57,234,71,56,236,73,56,238,75,54,240,77,54,242,79,52,243,81,52,245,83,51,246,85,50,248,87,49,249,89,48,250,91,47,251,92,46,252,94,46,253,96,45,254,98,44,254,100,44,254,102,43,255,103,43,255,105,43,255,107,43,255,108,43,255,110,44,255,111,45,255,113,46,255,114,47,255,116,49,255,117,50,255,118,52,255,120,54,255,121,57,255,123,59,255,124,61,255,125,64,255,127,66,255,128,68,255,130,71,255,131,73,255,133,75,255,134,78,255,136,80,255,138,82,255,139,84,255,141,86,255,143,88,255,144,90,255,146,92,255,148,94,255,150,96,255,151,98,255,153,100,255,155,103,255,157,105,255,159,107,255,160,109,255,162,112,255,164,114,255,166,116,255,168,119,255,170,121,255,172,123,255,174,126,255,176,128,255,178,131,255,180,133,255,182,136,255,184,138]

const SHADE =
    "linear-gradient(180deg,rgba(0,0,0,0.55) 0%,rgba(0,0,0,0) 20%,rgba(0,0,0,0) 62%,rgba(0,0,0,0.8) 88%,rgba(0,0,0,0.95) 100%),linear-gradient(90deg,rgba(0,0,0,0.72) 0%,rgba(0,0,0,0.25) 50%,rgba(0,0,0,0) 80%)"

// Framer compresses pictures, which would spoil the light map, so the exact file is asked for.
const FIRST = { fetchpriority: "high" } as Record<string, string>
const exact = (src: string) => (src.includes("framerusercontent.com") ? `${src.split("?")[0]}?lossless=1` : src)

/** The light map is a picture: red and green hold the light in fine steps, blue holds where the ember goes. */
function readLight(picture: HTMLImageElement) {
    const canvas = document.createElement("canvas")
    const width = (canvas.width = picture.naturalWidth)
    const height = (canvas.height = picture.naturalHeight)
    const context = canvas.getContext("2d", { willReadFrequently: true })
    if (!context) return null
    context.drawImage(picture, 0, 0)
    const from = context.getImageData(0, 0, width, height).data
    const data = new Float32Array(width * height * 2)
    for (let i = 0; i < width * height; i++) {
        data[i * 2] = ((from[i * 4] * 256 + from[i * 4 + 1]) / 65535) * 2 - 0.2
        data[i * 2 + 1] = from[i * 4 + 2] / 255
    }
    return { data, width, height }
}

/** A small fluid the cursor stirs: it carries the ember along, curls it and lets it cool. */
function makeWake(width: number, height: number) {
    const count = width * height
    const zero = () => new Float32Array(count)
    let u = zero()
    let v = zero()
    let dye = zero()
    let a = zero()
    let b = zero()
    let c = zero()
    const p = zero()
    const div = zero()
    const curl = zero()
    const carry = (out: Float32Array, field: Float32Array, dt: number, keep: number) => {
        for (let j = 1; j < height - 1; j++)
            for (let i = 1, k = j * width + 1; i < width - 1; i++, k++) {
                const x = Math.min(width - 1.501, Math.max(0.5, i - dt * u[k]))
                const y = Math.min(height - 1.501, Math.max(0.5, j - dt * v[k]))
                const x0 = x | 0
                const y0 = y | 0
                const fx = x - x0
                const fy = y - y0
                const q = y0 * width + x0
                out[k] = keep * ((field[q] * (1 - fx) + field[q + 1] * fx) * (1 - fy) + (field[q + width] * (1 - fx) + field[q + width + 1] * fx) * fy)
            }
    }
    return {
        width,
        height,
        drop(x: number, y: number, dx: number, dy: number, size: number, ink: number) {
            const reach = Math.ceil(size * 2.6)
            for (let j = Math.max(1, Math.floor(y - reach)); j < Math.min(height - 1, y + reach + 1); j++)
                for (let i = Math.max(1, Math.floor(x - reach)); i < Math.min(width - 1, x + reach + 1); i++) {
                    const g = Math.exp(-((i - x) ** 2 + (j - y) ** 2) / (size * size))
                    const k = j * width + i
                    const m = Math.min(1, g * 0.55)
                    u[k] += (dx - u[k]) * m
                    v[k] += (dy - v[k]) * m
                    dye[k] = Math.max(dye[k], Math.min(1, dye[k] + g * ink))
                }
        },
        step(dt: number, t: number) {
            for (let j = 1; j < height - 1; j++)
                for (let i = 1, k = j * width + 1; i < width - 1; i++, k++) {
                    const x = i / height
                    const y = j / height
                    u[k] += dt * width * 0.1 * (Math.sin(y * 9 + t * 0.9) + Math.sin(x * 5 - t * 0.6 + y * 4))
                    v[k] += dt * width * 0.1 * (Math.cos(x * 8 - t * 0.7) + Math.sin(y * 5 + t * 0.5 - x * 3))
                    curl[k] = (v[k + 1] - v[k - 1] - u[k + width] + u[k - width]) * 0.5
                }
            for (let j = 2; j < height - 2; j++)
                for (let i = 2, k = j * width + 2; i < width - 2; i++, k++) {
                    const gx = Math.abs(curl[k + 1]) - Math.abs(curl[k - 1])
                    const gy = Math.abs(curl[k + width]) - Math.abs(curl[k - width])
                    const force = (curl[k] * dt * 9) / (Math.hypot(gx, gy) + 0.001)
                    u[k] += gy * force
                    v[k] -= gx * force
                }
            for (let k = width; k < count - width; k++) div[k] = -0.5 * (u[k + 1] - u[k - 1] + v[k + width] - v[k - width])
            for (let k = 0; k < count; k++) p[k] *= 0.8
            for (let s = 0; s < 10; s++)
                for (let j = 1; j < height - 1; j++)
                    for (let i = 1, k = j * width + 1; i < width - 1; i++, k++) p[k] = (div[k] + p[k - 1] + p[k + 1] + p[k - width] + p[k + width]) * 0.25
            for (let j = 1; j < height - 1; j++)
                for (let i = 1, k = j * width + 1; i < width - 1; i++, k++) {
                    u[k] -= 0.5 * (p[k + 1] - p[k - 1])
                    v[k] -= 0.5 * (p[k + width] - p[k - width])
                }
            const drag = Math.exp(-dt * 1.7)
            carry(a, u, dt, drag)
            carry(b, v, dt, drag)
            carry(c, dye, dt, Math.exp(-dt / 1.6))
            ;[u, a] = [a, u]
            ;[v, b] = [b, v]
            ;[dye, c] = [c, dye]
            let most = 0
            for (let k = 0; k < count; k++) {
                dye[k] = Math.max(0, dye[k] - dt * 0.04)
                if (dye[k] > most) most = dye[k]
            }
            return most
        },
        /** Ember in red, push in green and blue, kept within a few fold widths. */
        write(out: Float32Array, cell: number) {
            for (let k = 0; k < count; k++) {
                const x = u[k] * cell * 0.09
                const y = v[k] * cell * 0.09
                const cap = Math.min(1, dye[k] * 3) / (1 + Math.hypot(x, y) / 46)
                out[k * 4] = dye[k]
                out[k * 4 + 1] = x * cap
                out[k * 4 + 2] = y * cap
            }
        },
    }
}

interface Props {
    image?: { src: string; srcSet?: string; alt?: string }
    light?: { src: string }
    focus?: number
    color?: number
    speed?: number
    motion?: boolean
    style?: CSSProperties
}

/**
 * Red background with ember light moving through the folds. Moving the cursor paints a flowing
 * trail of ember that cools back to red. The still picture shows until the motion is ready.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function HeroEmber({ image, light, focus = 50, color = 100, speed = 100, motion = true, style }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [ready, setReady] = useState(false)
    const isStatic = useIsStaticRenderer()
    const map = light?.src

    useEffect(() => {
        const canvas = canvasRef.current
        if (isStatic || !motion || !map || !canvas) return
        // With reduced motion nothing moves by itself, but the color still answers the cursor.
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" })
        if (!gl) return

        const compile = (type: number, source: string) => {
            const shader = gl.createShader(type)!
            gl.shaderSource(shader, source)
            gl.compileShader(shader)
            return shader
        }
        const program = gl.createProgram()!
        gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX))
        gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT))
        gl.linkProgram(program)
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
        gl.useProgram(program)
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
        const position = gl.getAttribLocation(program, "a")
        gl.enableVertexAttribArray(position)
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
        const at = (name: string) => gl.getUniformLocation(program, name)
        const uView = at("u_view")
        const uOrigin = at("u_origin")
        const uStep = at("u_step")
        const uMouse = at("u_mouse")
        const uTime = at("u_time")
        const uAmp = at("u_amp")
        const uSpan = at("u_span")
        gl.uniform1i(at("u_light"), 0)
        gl.uniform1i(at("u_ramp"), 1)
        gl.uniform1i(at("u_wake"), 2)
        gl.uniform1f(at("u_color"), color / 100)

        const texture = (unit: number, inner: number, format: number, width: number, height: number, data: Float32Array) => {
            gl.activeTexture(gl.TEXTURE0 + unit)
            gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
            gl.texImage2D(gl.TEXTURE_2D, 0, inner, width, height, 0, format, gl.FLOAT, data)
            for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE)
            for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR)
        }
        const ramp = new Float32Array(128 * 2 * 4)
        ;[...COOL, ...WARM].forEach((value, i) => (ramp[Math.floor(i / 3) * 4 + (i % 3)] = value))
        texture(1, gl.RGBA16F, gl.RGBA, 128, 2, ramp)

        let fluid = makeWake(2, 2)
        let flow = new Float32Array(16)
        texture(2, gl.RGBA16F, gl.RGBA, 2, 2, flow)

        let loaded = false
        let inView = true
        let frame = 0
        let clock = 0
        let last = 0
        let slow = 0
        let limit = 2
        let hover = 0
        let hoverTarget = 0
        let wet = 0
        const mouse = { x: 720, y: 450, tx: 720, ty: 450 }
        const brush = { x: 0, y: 0, tx: 0, ty: 0 }
        // Same crop as the still picture: cover the frame, leaning towards the focus point.
        const fit = { scale: 1, x: 0, y: 0 }

        const resize = () => {
            const width = Math.max(1, canvas.clientWidth)
            const height = Math.max(1, canvas.clientHeight)
            const density = Math.min(window.devicePixelRatio || 1, limit, 2880 / width)
            canvas.width = Math.round(width * density)
            canvas.height = Math.round(height * density)
            gl.viewport(0, 0, canvas.width, canvas.height)
            fit.scale = Math.max(width / 1440, height / 900)
            fit.x = (1440 - width / fit.scale) * (focus / 100)
            fit.y = (900 - height / fit.scale) / 2
            const columns = Math.max(24, Math.round(Math.sqrt((13000 * width) / height)))
            const rows = Math.max(24, Math.round((columns * height) / width))
            if (columns !== fluid.width || rows !== fluid.height) {
                fluid = makeWake(columns, rows)
                flow = new Float32Array(columns * rows * 4)
                gl.activeTexture(gl.TEXTURE2)
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, columns, rows, 0, gl.RGBA, gl.FLOAT, flow)
            }
        }
        // Moving the cursor lays down ember and pushes the light along. A resting cursor adds nothing.
        const paint = (dt: number) => {
            const reach = 1 - Math.exp(-dt / 0.06)
            const x = brush.x
            const y = brush.y
            brush.x += (brush.tx - x) * reach
            brush.y += (brush.ty - y) * reach
            const width = fluid.width
            const height = fluid.height
            const dx = (brush.x - x) * width
            const dy = (brush.y - y) * height
            const far = Math.hypot(dx, dy)
            if (far < 0.001) return
            const size = Math.max(0.052 * width, (64 / canvas.clientWidth) * width)
            const steps = Math.max(1, Math.ceil(far / (size * 0.4)))
            const amount = Math.min(1, (far / dt / width) * 2.4) * Math.min(1, dt * 26)
            for (let i = 1; i <= steps; i++)
                fluid.drop(x * width + (dx * i) / steps, y * height + (dy * i) / steps, (dx / dt) * 0.55, (dy / dt) * 0.55, size, amount)
            wet = 1
        }
        const stir = (seconds: number) => {
            if (!hoverTarget && wet <= 0.01) return
            const steps = Math.max(1, Math.min(4, Math.ceil(seconds / 0.02)))
            for (let i = 0; i < steps; i++) {
                if (hoverTarget) paint(seconds / steps)
                wet = Math.max(fluid.step(seconds / steps, clock), 0)
            }
            fluid.write(flow, 1440 / fluid.width)
            gl.activeTexture(gl.TEXTURE2)
            gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, fluid.width, fluid.height, gl.RGBA, gl.FLOAT, flow)
        }
        const render = (now: number) => {
            const passed = last ? now - last : 16
            last = now
            clock += (Math.min(passed, 100) / 1000) * (speed / 100)
            // If the computer can't keep up, draw fewer pixels.
            slow = passed > 26 && passed < 200 ? slow + 1 : Math.max(0, slow - 1)
            if (slow > 24 && limit > 0.75) {
                limit = Math.max(0.75, Math.min(limit, window.devicePixelRatio || 1) * 0.75)
                slow = 0
                resize()
            }
            mouse.x += (mouse.tx - mouse.x) * 0.08
            mouse.y += (mouse.ty - mouse.y) * 0.08
            hover += (hoverTarget - hover) * 0.06
            stir(Math.min(passed, 66) / 1000)
            const ease = calm ? 0 : Math.min(1, clock / 1.2)
            gl.uniform2f(uSpan, canvas.clientWidth / fit.scale, canvas.clientHeight / fit.scale)
            gl.uniform2f(uView, canvas.width, canvas.height)
            gl.uniform2f(uOrigin, fit.x, fit.y)
            gl.uniform1f(uStep, canvas.clientWidth / canvas.width / fit.scale)
            gl.uniform3f(uMouse, mouse.x, mouse.y, calm ? 0 : hover)
            gl.uniform1f(uTime, clock)
            gl.uniform1f(uAmp, ease * ease * (3 - 2 * ease))
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
            frame = requestAnimationFrame(render)
        }
        const update = () => {
            const run = loaded && inView && !document.hidden
            if (run && !frame) {
                last = 0
                frame = requestAnimationFrame(render)
            }
            if (!run && frame) {
                cancelAnimationFrame(frame)
                frame = 0
            }
        }

        let cancelled = false
        const picture = new Image()
        picture.crossOrigin = "anonymous"
        picture.fetchPriority = "high"
        picture.onload = () => {
            const read = cancelled ? null : readLight(picture)
            if (!read) return
            texture(0, gl.RG16F, gl.RG, read.width, read.height, read.data)
            loaded = true
            setReady(true)
            update()
        }
        picture.src = exact(map)

        // The copy sits on top of the background, so the pointer is followed on the window.
        const onMove = (event: PointerEvent) => {
            const box = canvas.getBoundingClientRect()
            const x = event.clientX - box.left
            const y = event.clientY - box.top
            const inside = x >= 0 && x <= box.width && y >= 0 && y <= box.height
            if (!inside) {
                hoverTarget = 0
                return
            }
            brush.tx = x / box.width
            brush.ty = y / box.height
            mouse.tx = fit.x + x / fit.scale
            mouse.ty = fit.y + y / fit.scale
            if (!hoverTarget) {
                brush.x = brush.tx
                brush.y = brush.ty
                if (hover < 0.05) {
                    mouse.x = mouse.tx
                    mouse.y = mouse.ty
                }
            }
            hoverTarget = 1
        }
        const onLeave = () => {
            hoverTarget = 0
        }
        const onLift = (event: PointerEvent) => {
            if (event.pointerType === "touch") hoverTarget = 0
        }
        const onLost = () => {
            loaded = false
            setReady(false)
            update()
        }
        window.addEventListener("pointermove", onMove, { passive: true })
        window.addEventListener("pointerup", onLift)
        window.addEventListener("pointercancel", onLift)
        document.documentElement.addEventListener("pointerleave", onLeave)
        document.addEventListener("visibilitychange", update)
        canvas.addEventListener("webglcontextlost", onLost)
        const sizes = new ResizeObserver(resize)
        sizes.observe(canvas)
        resize()
        const views = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting
            update()
        })
        views.observe(canvas)

        return () => {
            cancelled = true
            cancelAnimationFrame(frame)
            sizes.disconnect()
            views.disconnect()
            window.removeEventListener("pointermove", onMove)
            window.removeEventListener("pointerup", onLift)
            window.removeEventListener("pointercancel", onLift)
            document.documentElement.removeEventListener("pointerleave", onLeave)
            document.removeEventListener("visibilitychange", update)
            canvas.removeEventListener("webglcontextlost", onLost)
        }
    }, [map, motion, isStatic, focus, color, speed])

    const fill: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%" }
    return (
        <div aria-hidden="true" style={{ ...style, position: "relative", overflow: "hidden", background: "#0a0203", pointerEvents: "none" }}>
            {/* Asked for in the page itself, so the motion can start as soon as the scripts run. */}
            {motion && map && <link rel="preload" as="image" href={exact(map)} crossOrigin="anonymous" {...FIRST} />}
            {image?.src && <img {...FIRST} src={image.src} srcSet={image.srcSet} sizes="max(100vw, 160vh)" alt="" style={{ ...fill, objectFit: "cover", objectPosition: `${focus}% 50%` }} />}
            <canvas ref={canvasRef} style={{ ...fill, opacity: ready ? 1 : 0, transition: "opacity .4s ease" }} />
            <div style={{ ...fill, background: SHADE }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -1, height: 14, background: "linear-gradient(to bottom, rgba(0,0,0,0.76), #000 90%)" }} />
        </div>
    )
}

addPropertyControls(HeroEmber, {
    image: { type: ControlType.ResponsiveImage, title: "Picture" },
    light: { type: ControlType.ResponsiveImage, title: "Light map" },
    focus: { type: ControlType.Number, title: "Focus", description: "Which part shows on narrow screens. 0 is left, 100 is right.", defaultValue: 50, min: 0, max: 100, step: 1, unit: "%" },
    color: { type: ControlType.Number, title: "Color move", defaultValue: 100, min: 0, max: 200, step: 5, unit: "%" },
    speed: { type: ControlType.Number, title: "Speed", defaultValue: 100, min: 0, max: 300, step: 5, unit: "%" },
    motion: { type: ControlType.Boolean, title: "Motion", defaultValue: true },
})
