/*
 * The "404" on the not-found page: about 10,000 specks, placed exactly as in Figma, that shimmer at rest.
 * The pointer flings the specks near it outwards and leaves a dark trail; they spring back once it has passed.
 */

/** Where the number sits on the 1440 artboard, in the specks file's coordinates. */
const ART = { x: 215, y: 167, width: 1010 };
/** Red at three strengths, then white at two (the five layers in Figma). */
const LAYERS = [
  [0.882, 0.078, 0.22, 1],
  [0.882, 0.078, 0.22, 0.68],
  [0.882, 0.078, 0.22, 0.38],
  [0.988, 0.988, 0.988, 0.45],
  [0.988, 0.988, 0.988, 0.95],
];
const RECORD = 8; // bytes per speck: x, y (uint16 / 20), angle, length, width, layer
const FLOATS = 9; // per speck sent to the GPU: x, y, angle, length, width, r, g, b, a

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

/** Plain canvas drawing, for browsers without WebGL. */
function flatRenderer(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  return (d: Float32Array, count: number, width: number) => {
    const k = canvas.width / width;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < count * FLOATS; i += FLOATS) {
      const c = Math.cos(d[i + 2]) * k;
      const s = Math.sin(d[i + 2]) * k;
      ctx.setTransform(c, s, -s, c, d[i] * k, d[i + 1] * k);
      ctx.fillStyle = `rgba(${d[i + 5] * 255},${d[i + 6] * 255},${d[i + 7] * 255},${d[i + 8]})`;
      ctx.fillRect(-d[i + 3] / 2, -d[i + 4] / 2, d[i + 3], d[i + 4]);
    }
  };
}

export async function setupNotFound(section: HTMLElement) {
  document.title = "Page not found | 925 Studios";
  section.querySelector("[data-back]")?.addEventListener("click", () => {
    if (history.length > 1) history.back();
    else location.href = import.meta.env.BASE_URL;
  });

  const canvas = section.querySelector<HTMLCanvasElement>(".nf-canvas")!;
  const art = section.querySelector<HTMLElement>(".nf-art")!;
  const owl = section.querySelector<SVGElement>(".nf-owl")!;
  const bytes = await (await fetch(`${import.meta.env.BASE_URL}assets/404-specks.bin`)).arrayBuffer();
  const view = new DataView(bytes);
  const total = bytes.byteLength / RECORD;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const draw = renderer(canvas) ?? flatRenderer(canvas);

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
  if (!still) {
    for (let i = 0; i < total; i++) {
      const turn = Math.random() * Math.PI * 2;
      const far = 60 + Math.random() * 260;
      dx[i] = Math.cos(turn) * far;
      dy[i] = Math.sin(turn) * far;
    }
  }

  let width = 0;
  let height = 0;
  let scale = 1;
  let left = 0;
  let top = 0;
  let count = total;
  const measure = () => {
    const box = section.getBoundingClientRect();
    const spot = art.getBoundingClientRect();
    width = section.clientWidth;
    height = section.clientHeight;
    const zoom = box.width / width || 1; // the desktop page is zoomed to fit the window
    const density = Math.min(devicePixelRatio || 1, 2) * zoom;
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    scale = spot.width / zoom / ART.width;
    left = (spot.left - box.left) / zoom;
    top = (spot.top - box.top) / zoom;
    count = Math.round(total * Math.min(1, Math.max(0.6, scale * 1.15)));
  };

  // Pointer position in section pixels; `live` is false when it is away from the number.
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
      const shimmer = still ? 1 : 0.8 + 0.2 * Math.sin(time * (1.4 + luck * 3.2) + luck * 80);
      const drift = still ? 0 : 0.7;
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

  measure();
  new ResizeObserver(() => {
    measure();
    paint(performance.now() / 1000);
  }).observe(section);
  paint(0);
  if (still) return;

  const place = (e: PointerEvent) => {
    const box = section.getBoundingClientRect();
    const zoom = box.width / width || 1;
    const x = (e.clientX - box.left) / zoom;
    const y = (e.clientY - box.top) / zoom;
    const margin = 90 * scale;
    const over =
      x > left - margin && x < left + ART.width * scale + margin && y > top - margin * 0.6 && y < top + art.clientHeight + margin * 0.5;
    if (over && !pointer.live) {
      pointer.lastX = cursor.x = x;
      pointer.lastY = cursor.y = y;
      pointer.speedX = pointer.speedY = 0;
    }
    pointer.x = x;
    pointer.y = y;
    pointer.live = over;
    section.classList.toggle("has-owl", over && e.pointerType === "mouse");
  };
  const leave = () => {
    pointer.live = false;
    section.classList.remove("has-owl");
  };
  section.addEventListener("pointerdown", place);
  section.addEventListener("pointermove", place);
  section.addEventListener("pointerleave", leave);
  section.addEventListener("pointercancel", leave);
  section.addEventListener("pointerup", (e) => e.pointerType !== "mouse" && leave());

  let last = 0;
  let frame = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.034, Math.max(0.001, (now - last) / 1000));
    last = now;
    step(dt);
    const follow = 1 - Math.exp(-dt * 30);
    cursor.x += (pointer.x - cursor.x) * follow;
    cursor.y += (pointer.y - cursor.y) * follow;
    owl.style.transform = `translate(${cursor.x}px, ${cursor.y}px)`;
    paint(now / 1000);
    frame = requestAnimationFrame(tick);
  };
  // Rest while the number is off screen.
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (!entry.isIntersecting) return leave();
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }).observe(section);
}
