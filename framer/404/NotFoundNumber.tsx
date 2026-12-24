import { useEffect, useRef, type CSSProperties } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
import { SPECKS } from "./NotFoundSpecks.tsx"

/** The picture's size, and where it starts in the specks' coordinates. */
const ART = { x: 208, y: 160, width: 1024, height: 420 }
/** Room around the picture for specks that fly out of it, and for the pointer to come near. */
const BLEED = 200
const REACH = { x: 80, top: 50, bottom: 34 }
/** Red at three strengths, then white at two (the five layers in Figma). */
const LAYERS = [
  [0.882, 0.078, 0.22, 1],
  [0.882, 0.078, 0.22, 0.68],
  [0.882, 0.078, 0.22, 0.38],
  [0.988, 0.988, 0.988, 0.45],
  [0.988, 0.988, 0.988, 0.95],
];
const RECORD = 8 // bytes per speck
const FLOATS = 9 // per speck sent to the GPU: x, y, angle, length, width, r, g, b, a

const CSS = `
@keyframes not-found-show { to { opacity: 1; } }
.not-found-number { position: relative; width: 100%; height: 100%; }
.not-found-number img { display: block; width: 100%; height: 100%; object-fit: contain; opacity: 0; animation: not-found-show 0s 2.5s forwards; }
.not-found-number.is-still img { opacity: 1; animation: none; }
.not-found-number.is-live img { opacity: 0; animation: none; }
.not-found-number canvas { position: absolute; pointer-events: none; }
.not-found-number .zone { position: absolute; touch-action: pan-y; }
.not-found-number .owl { position: absolute; left: -20px; top: -20px; z-index: 1; pointer-events: none; opacity: 0; will-change: transform; transition: opacity .2s ease; }
.not-found-number.has-owl .zone { cursor: none; }
.not-found-number.has-owl .owl { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .not-found-number img { opacity: 1; animation: none; } }
`

const VERTEX = `
attribute vec2 corner; attribute vec2 place; attribute vec3 shape; attribute vec4 tint;
uniform vec2 size; varying vec4 color;
void main() {
  vec2 p = corner * shape.yz; float c = cos(shape.x), s = sin(shape.x);
  vec2 at = place + vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  gl_Position = vec4(at.x / size.x * 2. - 1., 1. - at.y / size.y * 2., 0., 1.);
  color = vec4(tint.rgb * tint.a, tint.a);
}`;
const FRAGMENT = `precision mediump float; varying vec4 color; void main() { gl_FragColor = color; }`;

function renderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
  const inst = gl?.getExtension("ANGLE_instanced_arrays");
  if (!gl || !inst) return null;
  const program = gl.createProgram()!;
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
    const shader = gl.createShader(type as number)!;
    gl.shaderSource(shader, source as string);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  let offset = 0;
  [["place", 2], ["shape", 3], ["tint", 4]].forEach(([name, count]) => {
    const at = gl.getAttribLocation(program, name as string);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, count as number, gl.FLOAT, false, FLOATS * 4, offset);
    inst.vertexAttribDivisorANGLE(at, 1);
    offset += (count as number) * 4;
  });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const size = gl.getUniformLocation(program, "size");

  return (data: Float32Array, count: number, width: number, height: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(size, width, height);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    inst.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 4, count);
  };
}

/** Starts the specks inside the component and returns the clean-up. */
function start(root: HTMLElement) {
  const canvas = root.querySelector("canvas")!;
  const zone = root.querySelector<HTMLElement>(".zone")!;
  const owl = root.querySelector<SVGElement>(".owl")!;
  const draw = renderer(canvas);
  if (!draw) {
    root.classList.add("is-still");
    return () => root.classList.remove("is-still");
  }
  const text = atob(SPECKS);
  const view = new DataView(Uint8Array.from(text, (c) => c.charCodeAt(0)).buffer);
  const total = text.length / RECORD;

  // Shuffled, so that a small screen can use just the first part of the list and still show an even number.
  const order = Array.from({ length: total }, (_, i) => i);
  for (let i = total - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const read = (get: (at: number) => number) => Float32Array.from(order, (i) => get(i * RECORD));
  const homeX = read((at) => view.getUint16(at, true) / 20 - ART.x);
  const homeY = read((at) => view.getUint16(at + 2, true) / 20 - ART.y);
  const angle = read((at) => (view.getUint8(at + 4) / 256) * Math.PI);
  const long = read((at) => view.getUint8(at + 5) / 20);
  const thick = read((at) => view.getUint8(at + 6) / 20);
  const layer = read((at) => view.getUint8(at + 7));
  const chance = Float32Array.from(order, () => Math.random());
  // Offset from home and speed, in artboard pixels.
  const dx = new Float32Array(total);
  const dy = new Float32Array(total);
  const vx = new Float32Array(total);
  const vy = new Float32Array(total);
  const data = new Float32Array(total * FLOATS);

  // The number gathers from a loose cloud when the page opens.
  for (let i = 0; i < total; i++) {
    const turn = Math.random() * Math.PI * 2;
    const far = 60 + Math.random() * 260;
    dx[i] = Math.cos(turn) * far;
    dy[i] = Math.sin(turn) * far;
  }

  let width = 0;
  let height = 0;
  let scale = 1;
  let left = 0;
  let top = 0;
  let count = total;
  const measure = () => {
    const wide = root.clientWidth;
    const tall = root.clientHeight;
    scale = Math.min(wide / ART.width, tall / ART.height);
    const bleed = Math.max(60, BLEED * scale);
    width = wide + bleed * 2;
    height = tall + bleed * 2;
    left = bleed + (wide - ART.width * scale) / 2;
    top = bleed + (tall - ART.height * scale) / 2;
    const density = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    Object.assign(canvas.style, { left: `${-bleed}px`, top: `${-bleed}px`, width: `${width}px`, height: `${height}px` });
    zone.style.inset = `${-REACH.top * scale}px ${-REACH.x * scale}px ${-REACH.bottom * scale}px`;
    count = Math.round(total * Math.min(1, Math.max(0.6, scale * 1.15)));
  };

  // Pointer position in canvas pixels; `live` is false when it is away from the number.
  const pointer = { x: 0, y: 0, lastX: 0, lastY: 0, speedX: 0, speedY: 0, live: false };
  const cursor = { x: 0, y: 0 };

  const step = (dt: number) => {
    if (pointer.live) {
      const ease = 1 - Math.exp(-dt * 26);
      pointer.speedX += ((pointer.x - pointer.lastX) / dt / scale - pointer.speedX) * ease;
      pointer.speedY += ((pointer.y - pointer.lastY) / dt / scale - pointer.speedY) * ease;
    }
    const px = (pointer.x - left) / scale;
    const py = (pointer.y - top) / scale;
    // The stretch travelled since the last frame, so a fast sweep leaves no gaps.
    const sx = (pointer.lastX - left) / scale;
    const sy = (pointer.lastY - top) / scale;
    const ex = px - sx;
    const ey = py - sy;
    const span = ex * ex + ey * ey || 1;
    const speed = Math.min(2600, Math.hypot(pointer.speedX, pointer.speedY));
    const small = scale < 0.6 ? 1.5 : 1; // a finger needs more room on a small number
    const reach = (74 + speed * 0.022) * small;
    const carryX = Math.max(-2600, Math.min(2600, pointer.speedX));
    const carryY = Math.max(-2600, Math.min(2600, pointer.speedY));

    for (let i = 0; i < count; i++) {
      const luck = chance[i];
      if (pointer.live) {
        const x = homeX[i] + dx[i];
        const y = homeY[i] + dy[i];
        const along = Math.max(0, Math.min(1, ((x - sx) * ex + (y - sy) * ey) / span));
        const ox = x - (sx + ex * along);
        const oy = y - (sy + ey * along);
        const away = ox * ox + oy * oy;
        if (away < reach * reach) {
          const d = Math.sqrt(away) || 1;
          const near = 1 - d / reach;
          const flung = luck > 0.8 ? 1.6 + (luck - 0.8) * 9 : 1; // a few fly much further than the rest
          const push = near * (9000 + speed * 7) * (0.55 + luck * 0.9) * flung * dt;
          vx[i] += (ox / d) * push + carryX * near * luck * 5 * dt;
          vy[i] += (oy / d) * push + carryY * near * luck * 5 * dt;
        }
      }
      const pull = 22 + luck * 30;
      const drag = Math.exp(-(8.2 + luck * 3) * dt);
      vx[i] = (vx[i] - dx[i] * pull * dt) * drag;
      vy[i] = (vy[i] - dy[i] * pull * dt) * drag;
      dx[i] += vx[i] * dt;
      dy[i] += vy[i] * dt;
    }
    pointer.lastX = pointer.x;
    pointer.lastY = pointer.y;
  };

  const paint = (time: number) => {
    const speck = Math.max(scale, 0.5);
    for (let i = 0, at = 0; i < count; i++, at += FLOATS) {
      const out = Math.hypot(dx[i], dy[i]);
      const luck = chance[i];
      const tint = LAYERS[layer[i]];
      // Moved specks turn to point away from home and stretch into sparks.
      const loose = Math.min(1, out / 26);
      let turn = angle[i];
      if (loose > 0.02) {
        let gap = (Math.atan2(dy[i], dx[i]) - turn) % Math.PI;
        if (gap > Math.PI / 2) gap -= Math.PI;
        if (gap < -Math.PI / 2) gap += Math.PI;
        turn += gap * loose;
      }
      const shimmer = 0.8 + 0.2 * Math.sin(time * (1.4 + luck * 3.2) + luck * 80);
      const drift = 0.7;
      data[at] = left + (homeX[i] + dx[i] + Math.sin(time * 1.3 + luck * 50) * drift) * scale;
      data[at + 1] = top + (homeY[i] + dy[i] + Math.cos(time * 1.1 + luck * 90) * drift) * scale;
      data[at + 2] = turn;
      data[at + 3] = long[i] * speck * (1 + loose * (0.5 + luck * 1.6));
      data[at + 4] = thick[i] * speck * (1 - loose * 0.3);
      data[at + 5] = tint[0];
      data[at + 6] = tint[1];
      data[at + 7] = tint[2];
      data[at + 8] = tint[3] * shimmer * (1 - Math.min(0.75, Math.max(0, out - 30) / 180));
    }
    draw(data, count, width, height);
  };

  const place = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    pointer.x = e.clientX - box.left;
    pointer.y = e.clientY - box.top;
    if (!pointer.live) {
      pointer.lastX = cursor.x = pointer.x;
      pointer.lastY = cursor.y = pointer.y;
      pointer.speedX = pointer.speedY = 0;
    }
    pointer.live = true;
    root.classList.toggle("has-owl", e.pointerType === "mouse");
  };
  const leave = () => {
    pointer.live = false;
    root.classList.remove("has-owl");
  };
  const lift = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") leave();
  };
  zone.addEventListener("pointerdown", place);
  zone.addEventListener("pointermove", place);
  zone.addEventListener("pointerleave", leave);
  zone.addEventListener("pointercancel", leave);
  zone.addEventListener("pointerup", lift);

  let last = 0;
  let frame = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.034, Math.max(0.001, (now - last) / 1000));
    last = now;
    step(dt);
    const follow = 1 - Math.exp(-dt * 30);
    cursor.x += (pointer.x - cursor.x) * follow;
    cursor.y += (pointer.y - cursor.y) * follow;
    owl.style.transform = `translate(${cursor.x + canvas.offsetLeft}px, ${cursor.y + canvas.offsetTop}px)`;
    paint(now / 1000);
    frame = requestAnimationFrame(tick);
  };

  measure();
  paint(0);
  root.classList.add("is-live");
  const resize = new ResizeObserver(() => {
    measure();
    paint(performance.now() / 1000);
  });
  resize.observe(root);
  // Rest while the number is off screen.
  const seen = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (!entry.isIntersecting) return leave();
    last = performance.now();
    frame = requestAnimationFrame(tick);
  });
  seen.observe(root);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    seen.disconnect();
    zone.removeEventListener("pointerdown", place);
    zone.removeEventListener("pointermove", place);
    zone.removeEventListener("pointerleave", leave);
    zone.removeEventListener("pointercancel", leave);
    zone.removeEventListener("pointerup", lift);
    root.classList.remove("is-live", "has-owl");
  };
}

interface Props {
  image?: { src?: string; srcSet?: string; alt?: string };
  motion?: boolean;
  style?: CSSProperties;
}

/**
 * "404" made of specks. They shimmer at rest, fly away from the pointer and spring back.
 * The picture shows on the Framer canvas, for people who ask for less motion, and without WebGL.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function NotFoundNumber({ image, motion = true, style }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const still = !motion || RenderTarget.current() === RenderTarget.canvas;

  useEffect(() => {
    if (still || !root.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return start(root.current);
  }, [still]);

  return (
    <div ref={root} className={`not-found-number${still ? " is-still" : ""}`} style={style}>
      <style>{CSS}</style>
      <img src={image?.src} srcSet={image?.srcSet} sizes="(max-width: 1072px) 100vw, 1024px" alt={image?.alt || "404 made of red and white specks"} />
      <canvas aria-hidden="true" />
      <div className="zone" aria-hidden="true" />
      <svg className="owl" aria-hidden="true" width="40" height="40" viewBox="0 0 40 40" fill="none">
        <g>
        <rect width="40" height="40" rx="20" fill="#E11438"/>
        <g>
        <path d="M14.8697 9.45279C14.5357 12.364 16.6211 14.035 18.5301 14.035C21.0118 14.035 22.5534 12.7935 22.8875 9.45279" strokeWidth="1.05727" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        <path d="M15.8957 13.3424C14.106 14.9412 12.7697 18.7592 12.8652 23.0544C12.9606 26.8724 14.3924 29.7359 16.54 31.6926" strokeWidth="1.05727" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        <path d="M22.2693 12.1265C24.3215 14.7514 25.4885 19.475 25.8942 24.4861C26.1328 27.5882 26.1328 29.4972 26.0374 31.1676" strokeWidth="1.05727" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        <path d="M23.5078 14.2253C21.7897 16.8501 21.6943 21.384 22.9351 25.202C23.8419 27.9462 24.9873 29.8552 26.0372 31.1676" strokeWidth="1.05727" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        <path d="M20.7397 28.3857V30.1992" strokeWidth="1.05727" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        <path d="M19.8806 31.0582C19.8806 30.5809 20.2624 30.1991 20.7397 30.1991C21.2169 30.1991 21.5987 30.5809 21.5987 31.0582" strokeWidth="1.05727" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        <path d="M12.4834 31.6926H27.5167" strokeWidth="1.05727" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        <path d="M14.8634 9.36009L14.3589 6.05426L16.5165 7.9057M20.8776 7.95941L23.7301 6.8323L23.2219 8.16763L22.8781 9.46917" strokeWidth="1.05727" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        <path d="M16.5525 7.91419C17.7143 7.09318 19.6505 7.09318 20.8897 7.91419" strokeWidth="1.05727" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        <path d="M15.8389 9.47815C16.7365 9.02932 17.8265 9.41403 18.4998 10.9529M21.2889 9.47815C20.3913 9.02932 19.3012 9.41403 18.628 10.9529" strokeWidth="0.634361" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        <path d="M16.5442 10.6964C16.5442 10.8494 16.605 10.9962 16.7132 11.1044C16.8214 11.2127 16.9682 11.2735 17.1213 11.2735C17.2743 11.2735 17.4211 11.2127 17.5293 11.1044C17.6375 10.9962 17.6983 10.8494 17.6983 10.6964C17.6983 10.5433 17.6375 10.3966 17.5293 10.2883C17.4211 10.1801 17.2743 10.1193 17.1213 10.1193C16.9682 10.1193 16.8214 10.1801 16.7132 10.2883C16.605 10.3966 16.5442 10.5433 16.5442 10.6964ZM19.4295 10.6964C19.4295 10.8494 19.4903 10.9962 19.5985 11.1044C19.7067 11.2127 19.8535 11.2735 20.0066 11.2735C20.1596 11.2735 20.3064 11.2127 20.4146 11.1044C20.5228 10.9962 20.5836 10.8494 20.5836 10.6964C20.5836 10.5433 20.5228 10.3966 20.4146 10.2883C20.3064 10.1801 20.1596 10.1193 20.0066 10.1193C19.8535 10.1193 19.7067 10.1801 19.5985 10.2883C19.4903 10.3966 19.4295 10.5433 19.4295 10.6964Z" strokeWidth="0.634361" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        <path d="M18.3394 11.1452C18.3394 11.7223 18.4676 12.1711 18.5638 12.5558C18.6599 12.1711 18.7882 11.7223 18.7882 11.1452C18.6599 10.9529 18.4676 10.9529 18.3394 11.1452Z" strokeWidth="0.634361" strokeLinecap="round" strokeLinejoin="round" stroke="#FCFCFC"/>
        </g>
        </g>
      </svg>
    </div>
  );
}

addPropertyControls(NotFoundNumber, {
  image: { type: ControlType.ResponsiveImage, title: "Still picture" },
  motion: { type: ControlType.Boolean, title: "Animation", defaultValue: true },
});
