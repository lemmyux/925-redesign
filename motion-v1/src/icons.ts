/*
 * Lucide icons (lucide-static, ISC licence) replace the arrows and chevrons exported from Figma.
 * Each swap keeps the original colour and centres a Lucide glyph in the original box.
 */
const PATHS: Record<string, string[]> = {
  "arrow-up-right": ["M7 7h10v10", "M7 17 17 7"],
  "arrow-left": ["m12 19-7-7 7-7", "M19 12H5"],
  "arrow-right": ["M5 12h14", "m12 5 7 7-7 7"],
  "chevron-down": ["m6 9 6 6 6-6"],
  check: ["M20 6 9 17l-5-5"],
  plus: ["M5 12h14", "M12 5v14"],
  "arrow-down": ["M12 5v14", "m19 12-7 7-7-7"],
  "arrow-up": ["m5 12 7-7 7 7", "M12 19V5"],
  "chevron-left": ["m15 18-6-6 6-6"],
  "chevron-right": ["m9 18 6-6-6-6"],
};

export function lucide(name: string, size: number | string, color = "currentColor", stroke = 2) {
  const s = typeof size === "number" ? `${size}px` : size;
  return `<svg class="lucide lucide-${name}" xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]
    .map((d) => `<path d="${d}"/>`)
    .join("")}</svg>`;
}

const colorOf = (el: Element, fallback = "currentColor") =>
  el.querySelector("[stroke]")?.getAttribute("stroke") ?? fallback;

/** Replace a Figma vector box with a centred Lucide icon of the given size. */
const GLYPHS: Record<string, string> = { "←": "arrow-left", "→": "arrow-right", "↓": "arrow-down", "↑": "arrow-up", "↗": "arrow-up-right" };

function swap(box: HTMLElement, name: string, size: number, stroke = 2) {
  // A round button (circle, outline or fill) keeps its size; only the glyph inside changes.
  const glyph = [...box.querySelectorAll("p")].map((p) => p.textContent?.trim() ?? "").find((t) => GLYPHS[t]);
  const isButton = box.offsetWidth > 24 || /\d/.test(box.style.borderRadius) || box.style.boxShadow || (box.style.background && !box.style.background.includes("url("));
  if (isButton) {
    const p = box.querySelector("p");
    const color = p ? getComputedStyle(p).color : colorOf(box, getComputedStyle(box).color);
    const inner = box.querySelector(":scope > p, :scope > .v, :scope > div");
    const icon = document.createElement("span");
    icon.className = "lucide-box";
    icon.style.cssText = `display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;flex-shrink:0;`;
    icon.innerHTML = lucide(glyph ? GLYPHS[glyph] : name, size, color, stroke);
    if (inner) {
      [...box.children].forEach((c) => c !== inner && c.remove());
      inner.replaceWith(icon);
    } else box.append(icon);
    return;
  }
  const color = colorOf(box, getComputedStyle(box).color);
  box.innerHTML = lucide(name, size, color, stroke);
  box.classList.add("lucide-box");
  box.style.width = box.style.height = `${size}px`;
  box.style.display = "flex";
  box.style.alignItems = "center";
  box.style.justifyContent = "center";
  if (box.style.position === "absolute") {
    // vectors inside a fixed frame: fill the frame instead
    box.style.position = "static";
  }
}

export function lucideIcons(root: ParentNode) {
  const all = <T extends HTMLElement = HTMLElement>(sel: string) => [...root.querySelectorAll<T>(sel)];

  all('[data-name="Arrow"]').forEach((b) => swap(b, "arrow-up-right", 16));
  all('[data-name="Arrow left"]').forEach((b) => swap(b, "arrow-left", 18));
  all('[data-name="Arrow right"]').forEach((b) => swap(b, "arrow-right", 18));
  all('[data-name="Chevron"]').forEach((b) => swap(b, "chevron-down", 16));

  // Showreel side tabs: chevrons inside a 12px frame.
  all('[data-name="Prev"] > [data-name="Frame"], [data-name="Next"] > [data-name="Frame"]').forEach((frame) => {
    const name = frame.parentElement?.dataset.name === "Prev" ? "chevron-left" : "chevron-right";
    swap(frame, name, 14, 2.5);
  });

  // Dropdown "View all" links: 16px frame holding a right arrow.
  all('[data-name="Frame"]').forEach((frame) => {
    const d = frame.querySelector("path")?.getAttribute("d") ?? "";
    if (d.startsWith("M0.875 4.875H10.2083")) swap(frame, "arrow-right", 16);
  });

  // Round "↗" icon chips (Outcomes stats).
  all("p").filter((p) => !p.children.length && GLYPHS[(p.textContent ?? "").trim()]).forEach((p) => {
    const color = getComputedStyle(p).color;
    const name = GLYPHS[(p.textContent ?? "").trim()];
    const span = document.createElement("span");
    span.className = "lucide-box";
    span.style.cssText = "display:flex;align-items:center;justify-content:center;width:16px;height:16px;";
    span.innerHTML = lucide(name, 16, color);
    p.replaceWith(span);
  });

  // "View project ↗", "(10) Case studies ↗", "Verified review on Clutch ↗": inline icon.
  all("p, span, a").forEach((el) => {
    if (el.children.length) return;
    const text = el.textContent ?? "";
    if (!/\s↗$/.test(text)) return;
    el.textContent = text.replace(/\s*↗$/, " ");
    el.insertAdjacentHTML(
      "beforeend",
      `<span class="lucide-inline">${lucide("arrow-up-right", "1em", "currentColor", 2)}</span>`,
    );
  });
}
