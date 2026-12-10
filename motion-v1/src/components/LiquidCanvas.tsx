import { useEffect, useRef } from "react";

const vertexSource = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

// Ambient liquid flow plus a cursor-driven ripple and lens, computed on the GPU.
const fragmentSource = `
precision mediump float;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec2 u_mouse;
uniform vec2 u_scale;
uniform float u_time;
uniform float u_hover;
varying vec2 v_uv;

void main() {
  float aspect = u_res.x / u_res.y;
  vec2 uv = v_uv;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = u_time;

  vec2 flow = vec2(
    sin(p.y * 6.0 + t * 0.9) + sin(p.x * 3.0 - t * 0.6 + p.y * 2.0),
    cos(p.x * 5.0 - t * 0.7) + sin(p.y * 4.0 + t * 0.5 - p.x * 1.5)
  ) * 0.0035;

  vec2 m = vec2(u_mouse.x * aspect, u_mouse.y);
  vec2 d = p - m;
  float dist = length(d);
  vec2 dir = dist > 0.0001 ? d / dist : vec2(0.0);
  float ripple = sin(dist * 38.0 - t * 5.0) * exp(-dist * 5.5) * u_hover;
  vec2 pull = -d * exp(-dist * dist * 18.0) * 0.07 * u_hover;
  vec2 offset = flow + (dir * ripple * 0.012 + pull) / vec2(aspect, 1.0);

  vec2 tuv = (uv + offset - 0.5) * u_scale + 0.5;
  vec4 color = texture2D(u_tex, tuv);

  float glow = exp(-dist * dist * 14.0) * u_hover;
  color.r = mix(color.r, texture2D(u_tex, tuv + dir * 0.005 * glow).r, glow);
  color.rgb += vec3(1.0, 0.27, 0.18) * glow * 0.16;
  color.rgb = (color.rgb - 0.5) * 1.06 + 0.5;
  gl_FragColor = vec4(color.rgb, 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

export default function LiquidCanvas({ src }: { src: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas || !gl) return; // The static <img> underneath stays visible as a fallback.

    const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uRes = uniform("u_res");
    const uMouse = uniform("u_mouse");
    const uScale = uniform("u_scale");
    const uTime = uniform("u_time");
    const uHover = uniform("u_hover");

    let imageAspect = 1;
    let textureReady = false;
    let running = false;
    let inView = true;
    let frame = 0;
    const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
    let hover = 0;
    let hoverTarget = 0;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const render = () => {
      frame = 0;
      if (!running) return;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;
      hover += (hoverTarget - hover) * 0.06;

      const canvasAspect = canvas.width / canvas.height;
      // Emulate object-fit: cover, slightly zoomed so displaced edges never sample outside.
      const scaleX = canvasAspect > imageAspect ? 0.96 : (canvasAspect / imageAspect) * 0.96;
      const scaleY = canvasAspect > imageAspect ? (imageAspect / canvasAspect) * 0.96 : 0.96;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform2f(uScale, scaleX, scaleY);
      gl.uniform1f(uTime, (performance.now() - start) / 1000);
      gl.uniform1f(uHover, hover);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      frame = requestAnimationFrame(render);
    };

    const updateRunning = () => {
      const shouldRun = textureReady && inView && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        frame = requestAnimationFrame(render);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    };

    const image = new Image();
    image.onload = () => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      imageAspect = image.naturalWidth / image.naturalHeight;
      textureReady = true;
      canvas.classList.add("is-ready");
      updateRunning();
    };
    image.src = src;

    const host = canvas.parentElement?.parentElement ?? canvas;
    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      mouse.targetX = (event.clientX - bounds.left) / bounds.width;
      mouse.targetY = 1 - (event.clientY - bounds.top) / bounds.height;
      hoverTarget = 1;
    };
    const onPointerLeave = () => {
      hoverTarget = 0;
    };
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    // Stop rendering entirely while the hero is scrolled out of view.
    const viewObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateRunning();
    });
    viewObserver.observe(canvas);
    document.addEventListener("visibilitychange", updateRunning);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", updateRunning);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [src]);

  return <canvas ref={canvasRef} className="liquid-canvas" aria-hidden="true" />;
}
