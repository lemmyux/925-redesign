// Turns the static Figma export (src/figma/landing.html, frame 2444:202) into the live page:
// it adds the hooks the motion layer (interactions.ts + index.css) looks for, and builds the
// pieces that only exist in code: the liquid hero, the showreel player, the sticky case stack,
// the swapping "Our work" pill, the jumping owl, the award tiles and the nav dropdowns.
import navServices from "./figma/dd-services.html?raw";
import navWork from "./figma/dd-work.html?raw";
import navAbout from "./figma/dd-about.html?raw";

const A = `${import.meta.env.BASE_URL}assets`;
const q = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => root.querySelector<T>(sel);
const qa = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => [...root.querySelectorAll<T>(sel)];
const section = (page: HTMLElement, prefix: string) => q(page, `:scope > [data-name^="${prefix}"]`);
const bgUrl = (el: HTMLElement | null) => (el ? (el.style.backgroundImage.match(/url\("?([^")]+)"?\)/) || [])[1] : undefined);

/** Hero: WebGL liquid texture under the copy (the React canvas mounts into .liquid-mount). */
function hero(page: HTMLElement) {
  const s = section(page, "Hero");
  if (!s) return null;
  s.classList.add("liquid-hero");
  const tex = q(s, '[data-name="Texture · image 27"]');
  const src = bgUrl(tex);
  const mount = document.createElement("div");
  mount.className = "liquid-mount";
  mount.style.cssText = "position:absolute;inset:0;";
  tex?.append(mount);
  // the readability shade must cover the whole hero
  const shade = q(s, '[data-name="Readability shade"]');
  if (shade) shade.dataset.nodeId = "1942:4024";
  return src ? { mount, src } : null;
}

/** Nav: pinned to the top, with the three Figma dropdown panels (2573:246 / 324 / 373). */
function nav(page: HTMLElement) {
  const navEl = q(page, '[data-name="Navigation / Desktop"]');
  if (!navEl) return;
  const bar = document.createElement("header");
  bar.className = "site-nav";
  navEl.replaceWith(document.createComment("nav moved to .site-nav"));
  navEl.style.position = "relative";
  navEl.style.left = navEl.style.top = "";
  bar.append(navEl);
  const panels: Record<string, string> = { Services: navServices, "Our work": navWork, "About us": navAbout };
  const links = qa(navEl, '[data-name="Links"] > *');
  let open: HTMLElement | null = null;
  let timer = 0;
  const close = () => {
    open?.classList.remove("is-open");
    bar.querySelector(".nav-panel.is-open")?.classList.remove("is-open");
    open = null;
  };
  links.forEach((link) => {
    const label = link.dataset.name ?? "";
    link.classList.add("nav-link");
    const html = panels[label];
    if (!html) {
      link.addEventListener("mouseenter", close);
      return;
    }
    link.classList.add("has-dropdown");
    const panel = document.createElement("div");
    panel.className = "nav-panel";
    panel.innerHTML = html;
    panel.dataset.for = label;
    bar.append(panel);
    const show = () => {
      window.clearTimeout(timer);
      if (open === link) return;
      close();
      open = link;
      link.classList.add("is-open");
      panel.classList.add("is-open");
    };
    const hide = () => {
      timer = window.setTimeout(close, 160);
    };
    link.addEventListener("mouseenter", show);
    link.addEventListener("mouseleave", hide);
    link.addEventListener("click", (e) => {
      e.stopPropagation();
      if (open === link) close();
      else show();
    });
    panel.addEventListener("mouseenter", () => window.clearTimeout(timer));
    panel.addEventListener("mouseleave", hide);
  });
  document.addEventListener("click", (e) => {
    if (!bar.contains(e.target as Node)) close();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
  const onScroll = () => bar.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  page.before(bar);
}

/** Show reel: the player cycles through the 8 thumbnails every second; arrows and thumbs pick a frame. */
function showreel(page: HTMLElement) {
  const s = section(page, "Show reel");
  if (!s) return;
  const player = q(s, '[data-name="Player"]');
  const thumbs = qa(s, '[data-name^="Thumb "]');
  const counter = player ? qa(player, "p").find((p) => /\d+ \/ \d+/.test(p.textContent ?? "")) : undefined;
  if (!player || !thumbs.length) return;
  const frames = thumbs.map((t) => bgUrl(t)).filter(Boolean) as string[];
  const img = document.createElement("img");
  img.alt = "";
  img.className = "showreel-frame";
  img.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:4px;pointer-events:none;";
  player.style.backgroundImage = "none";
  player.prepend(img);
  let active = 3;
  const set = (i: number) => {
    active = (i + frames.length) % frames.length;
    thumbs.forEach((t, j) => {
      t.classList.add("showreel-thumb");
      t.classList.toggle("is-active", j === active);
      t.style.opacity = j === active ? "1" : "0.45";
      t.style.boxShadow = j === active ? "inset 0 0 0 2px #e11438" : "";
    });
    if (counter) counter.textContent = `${String(active + 1).padStart(2, "0")} / ${String(frames.length).padStart(2, "0")}`;
  };
  // keep one element in place so the CSS frame animation replays on each swap
  let current = img;
  const swap = (i: number) => {
    active = (i + frames.length) % frames.length;
    const next = current.cloneNode() as HTMLImageElement;
    next.src = frames[active];
    current.replaceWith(next);
    current = next;
    set(active);
  };
  img.src = frames[active];
  set(active);
  let timerId = window.setInterval(() => swap(active + 1), 1000);
  const restart = () => {
    window.clearInterval(timerId);
    timerId = window.setInterval(() => swap(active + 1), 1000);
  };
  thumbs.forEach((t, j) => {
    t.style.cursor = "pointer";
    t.addEventListener("click", () => { swap(j); restart(); });
  });
  q(player, '[data-name="Prev"]')?.addEventListener("click", () => { swap(active - 1); restart(); });
  q(player, '[data-name="Next"]')?.addEventListener("click", () => { swap(active + 1); restart(); });
}

/** Case study: the three Figma cards become the sticky Skarlo-style stack; the pill swaps pictures. */
function caseStudy(page: HTMLElement) {
  const s = section(page, "Case study");
  if (!s) return;
  const cards = qa(s, '[data-name^="Stack card /"]');
  const group = q(s, ':scope > [data-name="Group 5"]');
  if (cards.length && group) {
    // back to front, as drawn in Figma: the full-size card is the one on top
    const ordered = [...cards].sort((a, b) => a.offsetWidth - b.offsetWidth);
    const stack = document.createElement("div");
    stack.className = "case-stack";
    stack.dataset.name = "Stack";
    stack.style.cssText = "position:relative;width:1140px;flex-shrink:0;";
    ordered.forEach((card) => {
      const slot = document.createElement("div");
      slot.className = "stack-slot";
      const w = card.offsetWidth;
      card.classList.add("stack-card");
      card.style.position = "relative";
      card.style.left = card.style.top = "0px";
      card.style.zoom = String(1140 / w);
      slot.append(card);
      stack.append(slot);
    });
    group.replaceWith(stack);
  }
  const pill = q(s, '[data-name="Image · Product redesign"]');
  if (pill) {
    pill.classList.add("pill-flip");
    pill.style.background = "none";
    for (let i = 1; i <= 16; i++) {
      const img = document.createElement("img");
      img.className = `pill-img${i === 1 ? " is-on" : ""}`;
      img.alt = "";
      img.src = `${A}/pill-${i}.jpg`;
      pill.append(img);
    }
  }
}

/** Services: the image frame needs an <img> for the crossfade swapper. */
function services(page: HTMLElement) {
  const s = section(page, "Services");
  const frame = s && q(s, '[data-name="Image · Product redesign"]');
  const src = bgUrl(frame ?? null);
  if (!frame || !src) return;
  const img = document.createElement("img");
  img.alt = "";
  img.src = src;
  img.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;";
  frame.style.position = frame.style.position || "relative";
  frame.style.backgroundImage = "none";
  frame.append(img);
}

/** How we work: the owl logo hops across the five step titles. */
function howWeWork(page: HTMLElement) {
  const timeline = q(page, '[data-name="Timeline"]');
  if (!timeline) return;
  const hop = document.createElement("div");
  hop.className = "hop-x";
  hop.setAttribute("aria-hidden", "true");
  hop.dataset.name = "Jumping O";
  hop.innerHTML = `<div class="hop-y"><img alt="" class="hop-ball" src="${A}/bc59f.svg"></div>`;
  timeline.append(hop);
}

/** Award: each image + caption + year becomes one tile so they can slide in staggered. */
function awards(page: HTMLElement) {
  const s = section(page, "Award");
  const card = s && q(s, ':scope > [data-name="Card"]');
  if (!card) return;
  card.classList.add("award-stagger");
  const kids = [...card.children] as HTMLElement[];
  for (let i = 0; i + 2 < kids.length; i += 3) {
    const [im, cap, year] = kids.slice(i, i + 3);
    const left = parseFloat(im.style.left) || 0;
    const top = parseFloat(im.style.top) || 0;
    const tile = document.createElement("div");
    tile.className = "award-tile";
    tile.style.cssText = `position:absolute;left:${left}px;top:${top}px;width:${im.offsetWidth}px;height:${(parseFloat(year.style.top) || 0) - top + year.offsetHeight}px;`;
    [im, cap, year].forEach((el) => {
      el.style.left = `${(parseFloat(el.style.left) || 0) - left}px`;
      el.style.top = `${(parseFloat(el.style.top) || 0) - top}px`;
      tile.append(el);
    });
    card.append(tile);
  }
}

/** Form chips: dark/red filled chips start selected. */
function chips(page: HTMLElement) {
  qa(page, '[data-name^="Chip"]').forEach((chip) => {
    const bg = chip.style.background || chip.style.backgroundColor;
    const on = /#(000000|e11438|171819)|rgb\(0, 0, 0\)/i.test(bg);
    if (on) chip.classList.add("bg-black");
  });
}

/** Buttons and nav labels get pointer cursors; inputs become real inputs. */
function affordances(page: HTMLElement) {
  qa(page, '[data-name^="Button"], [data-name^="Chip"], [data-name^="Item /"], [data-name="Read link"]').forEach(
    (el) => (el.style.cursor = "pointer"),
  );
}

export function prepPage(page: HTMLElement) {
  const heroCanvas = hero(page);
  nav(page);
  showreel(page);
  caseStudy(page);
  services(page);
  howWeWork(page);
  awards(page);
  chips(page);
  affordances(page);
  return { heroCanvas };
}
