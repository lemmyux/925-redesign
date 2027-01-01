// Turns the static Figma export (src/figma/landing.html, frame 2444:202) into the live page:
// it adds the hooks the motion layer (interactions.ts + index.css) looks for, and builds the
// pieces that only exist in code: the liquid hero, the showreel player, the sticky case stack,
// the swapping "Our work" pill, the jumping owl, the award tiles and the nav dropdowns.
import { setupNotFound } from "./notFound";
import { blogPage, postUrl } from "./blog";
import { adaptPage } from "./fluid";
import navServices from "./figma/dd-services.html?raw";
import navWork from "./figma/dd-work.html?raw";
import navAbout from "./figma/dd-about.html?raw";

import { lucide, lucideIcons } from "./icons";
import { SERVICES, createImageSwapper } from "./interactions";
import { lazyImages, reserveHeight, smoothTo } from "./scroll";
import navHtml from "./figma/nav.html?raw";
import FAQ_ANSWERS from "./faq-answers.json";
import USE_CASES from "./use-cases.json";


const A = `${import.meta.env.BASE_URL}assets`;
const q = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => root.querySelector<T>(sel);
const qa = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => [...root.querySelectorAll<T>(sel)];
const section = (page: HTMLElement, prefix: string) => q(page, `:scope > [data-name^="${prefix}"]`);
/** The page scale set in index.html: the 1440 artboard zooms to fit the window. */
const pageScale = () => Number(getComputedStyle(document.documentElement).getPropertyValue("--z")) || 1;
const bgUrl = (el: HTMLElement | null) => (el ? (el.style.backgroundImage.match(/url\("?([^")]+)"?\)/) || [])[1] : undefined);

/** Hero: WebGL liquid texture under the copy (the React canvas mounts into .liquid-mount). */
function hero(page: HTMLElement) {
  const s = section(page, "Hero");
  if (!s) return null;
  s.classList.add("liquid-hero");
  const tex = q(s, '[data-name="Texture · image 27"]');
  const src = bgUrl(tex);
  // The canvas mounts straight into the texture layer, so its pointer host is the hero itself
  // (LiquidCanvas listens on canvas.parentElement.parentElement), as in the earlier V1.
  const mount = tex;
  // Primary button: animated gradient ring, and the two warm glows orbit it.
  const primary = q(s, '[data-name="Primary"]');
  if (primary) {
    primary.classList.add("hero-primary-button");
    primary.style.border = "5px solid transparent";
    primary.style.background = "";
  }
  // the readability shade must cover the whole hero
  const shade = q(s, '[data-name="Readability shade"]');
  if (shade) shade.dataset.nodeId = "1942:4024";
  return src && mount ? { mount, src } : null;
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
  bar.append(burger(navEl));
  page.before(bar);
}

/** Tablet and phone menu: a button beside "Let's talk" that opens the links full screen. */
function burger(navEl: HTMLElement) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "nav-burger";
  button.setAttribute("aria-label", "Menu");
  button.setAttribute("aria-expanded", "false");
  button.innerHTML = "<span></span><span></span>";
  const sheet = document.createElement("nav");
  sheet.className = "nav-sheet";
  const item = (label: string, href: string) => `<a href="${href}">${label}</a>`;
  const cases = Object.entries(CASE_ROUTES).map(([name, href]) => item(name, href)).join("");
  const services = ["Agentic websites", "MVP design", "AI product design", "Founder videos", "Branding", "Engineering"]
    .map((name) => item(name, `${BASE}services/${name.toLowerCase().replace(/ /g, "-")}/`)).join("");
  sheet.innerHTML =
    item("Home", BASE) +
    `<details><summary>Services</summary><div>${item("All services", BASE + "services/")}${services}</div></details>` +
    `<details><summary>Our work</summary><div>${cases}</div></details>` +
    item("Outcomes", BASE + "outcomes/") + item("Pricing", BASE + "#pricing") + item("Blog", BASE + "blog/") + item("About us", BASE + "about/");
  const toggle = (open: boolean) => {
    document.documentElement.classList.toggle("nav-open", open);
    button.setAttribute("aria-expanded", String(open));
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
  };
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    toggle(!document.documentElement.classList.contains("nav-open"));
  });
  sheet.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a) return;
    toggle(false);
    const pricing = document.querySelector<HTMLElement>('.prototype-page[data-page="landing"] > [data-name^="V7"]');
    if (a.textContent === "Pricing" && pricing) {
      e.preventDefault();
      smoothTo(pricing);
    }
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && toggle(false));
  window.addEventListener("resize", () => window.innerWidth >= 1200 && toggle(false));
  navEl.querySelector('[data-name="Nav"]')?.append(button);
  return sheet;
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
  let active = 0;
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
  if (cards.length === 3 && group) buildDeck(s, group, cards);
  const pill = q(s, '[data-name="Image · Product redesign"]');
  if (pill) {
    pill.classList.add("pill-flip");
    pill.style.background = "none";
    for (let i = 1; i <= 6; i++) {
      const img = document.createElement("img");
      img.className = `pill-img${i === 1 ? " is-on" : ""}`;
      img.alt = "";
      img.src = `${A}/home/pill-${i}.jpg`;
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

/** How we work: the owl logo hops across the step titles. */
function howWeWork(page: HTMLElement) {
  const timeline = q(page, '[data-name="Timeline"]');
  if (!timeline) return;
  // On small screens the steps become a list: chip, title, timing (see responsive.css).
  const rank: Record<string, number> = { "Step title": 1, "Step time": 2 };
  let step = -1;
  ([...timeline.children] as HTMLElement[]).forEach((el) => {
    if (el.dataset.name === "Stem") step += 1;
    el.style.setProperty("--ord", String(step * 10 + (rank[el.dataset.name ?? ""] ?? 0)));
  });
  const hop = document.createElement("div");
  hop.className = "hop-x";
  hop.setAttribute("aria-hidden", "true");
  hop.dataset.name = "Jumping O";
  hop.innerHTML = `<div class="hop-y"><img alt="" class="hop-ball" src="${A}/bc59f.svg"></div>`;
  timeline.append(hop);
  // The hop path is measured from the step titles, so it follows however many steps Figma has.
  requestAnimationFrame(() => hopPath(timeline, hop));
}

function hopPath(timeline: HTMLElement, hop: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = timeline.getBoundingClientRect();
  const zoom = timeline.offsetWidth ? box.width / timeline.offsetWidth : 1;
  const spots = qa(timeline, ':scope > [data-name="Step title"]').map((t) => {
    const r = t.getBoundingClientRect();
    return { x: (r.left - box.left + r.width / 2) / zoom - 12, y: (r.top - box.top) / zoom - 40 };
  });
  const n = spots.length;
  if (n < 2) return;
  const yEl = q(hop, ".hop-y");
  const ball = q(hop, ".hop-ball");
  if (!yEl || !ball) return;
  const X: Keyframe[] = [];
  const Y: Keyframe[] = [];
  const S: Keyframe[] = [];
  const up = "cubic-bezier(.3,.8,.5,1)";
  const down = "cubic-bezier(.5,0,.7,.2)";
  for (let k = 0; k < n; k++) {
    const a = k / n;
    const d = 1 / n;
    const here = spots[k];
    if (k < n - 1) {
      const next = spots[k + 1];
      const apex = Math.min(here.y, next.y) - 120;
      X.push({ offset: a, transform: `translateX(${here.x}px)` }, { offset: a + 0.3 * d, transform: `translateX(${here.x}px)` });
      Y.push(
        { offset: a, transform: `translateY(${here.y}px)` },
        { offset: a + 0.3 * d, transform: `translateY(${here.y}px)`, easing: up },
        { offset: a + 0.65 * d, transform: `translateY(${apex}px)`, easing: down },
      );
      S.push({ offset: a, transform: "scale(1.15,.85)", opacity: 1 }, { offset: a + 0.12 * d, transform: "scale(1)", opacity: 1 });
    } else {
      const first = spots[0];
      X.push(
        { offset: a, transform: `translateX(${here.x}px)` },
        { offset: a + 0.55 * d, transform: `translateX(${here.x}px)` },
        { offset: a + 0.56 * d, transform: `translateX(${first.x}px)` },
        { offset: 1, transform: `translateX(${first.x}px)` },
      );
      Y.push(
        { offset: a, transform: `translateY(${here.y}px)` },
        { offset: a + 0.55 * d, transform: `translateY(${here.y}px)` },
        { offset: a + 0.56 * d, transform: `translateY(${first.y - 120}px)`, easing: down },
        { offset: 1, transform: `translateY(${first.y}px)` },
      );
      S.push(
        { offset: a, transform: "scale(1.15,.85)", opacity: 1 },
        { offset: a + 0.12 * d, transform: "scale(1)", opacity: 1 },
        { offset: a + 0.4 * d, transform: "scale(1)", opacity: 1 },
        { offset: a + 0.55 * d, transform: "scale(.4)", opacity: 0 },
        { offset: a + 0.56 * d, transform: "scale(.4)", opacity: 0 },
        { offset: a + 0.7 * d, transform: "scale(1)", opacity: 1 },
        { offset: 1, transform: "scale(1.15,.85)", opacity: 1 },
      );
    }
  }
  const timing = { duration: n * 1200, iterations: Infinity };
  [hop, yEl, ball].forEach((el) => (el.style.animation = "none"));
  hop.animate(X, timing);
  yEl.animate(Y, timing);
  ball.animate(S, timing);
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

/*
 * Case study deck. At rest it is exactly the Figma pose (2444:328): the front card, a smaller card
 * peeking out above it and a smaller one peeking out below. The deck pins while you scroll; each
 * step the card underneath rises to the front and covers it, the front card steps back behind,
 * and the old back card drops underneath, so all three case studies come to the front in turn.
 */
type Pose = { y: number; s: number; dim: number; z: number };
const POSES: Pose[] = [
  { y: 24, s: 1, dim: 0, z: 3 }, // front (Ayurveda in Figma: 1140 wide, 24 below the group top)
  { y: 0, s: 1072 / 1140, dim: 0.55, z: 2 }, // behind, peeking above (Hoppin: 1072 wide)
  { y: 146, s: 980 / 1140, dim: 0.45, z: 1 }, // underneath, peeking below (Flux: 980 wide)
];
const STEP_PX = 640; // scroll distance per card change

/** Featured projects, in the client's order (Loom feedback, 22 Dec). Five only: the rest live in the nav. */
const FEATURED = [
  { name: "Arentha", title: "How we helped Arentha launch an AI platform with a website live in two weeks", year: "2026", services: "Web design  ·  Webflow", cover: "deck-arentha" },
  { name: "MARA", title: "How we helped MARA answer 85K+ hotel reviews a month with AI", year: "2026", services: "Product design  ·  UX/UI  ·  Web design", cover: "deck-mara" },
  { name: "Scope", title: "How we helped Jack Duval redesign Scope, his terminal for trading Pump.fun launches", year: "2026", services: "Product design  ·  UX/UI  ·  Brand", cover: "deck-scope" },
  { name: "SOIN", title: "How we helped SOIN Global bring AI intelligence to the Web3 creator economy", year: "2025", services: "Product design  ·  Web design  ·  Pitch deck", cover: "deck-soin" },
  { name: "Ayurveda Sofia", title: "How we helped Ayurveda Sofia Clinic lift booking conversions by 66% in three months", year: "2026", services: "App design  ·  Web design", cover: "deck-ayurveda" },
];

function buildDeck(s: HTMLElement, group: HTMLElement, cards: HTMLElement[]) {
  // Every project is a copy of the widest (front) Figma card with its own copy and cover.
  const height = group.offsetHeight || 664;
  const designed = (c: HTMLElement) => parseFloat(c.style.width) || c.offsetWidth; // small screens cap the rendered width
  const template = [...cards].sort((a, b) => designed(b) - designed(a))[0];
  const real = FEATURED.map((c, i) => {
    const card = template.cloneNode(true) as HTMLElement;
    card.dataset.name = `Stack card / ${c.name}`;
    const set = (sel: string, v: string) => {
      const el = q(card, sel);
      if (el) el.textContent = v;
    };
    set('[data-name="Name"]', c.title);
    set('[data-name="Year"]', c.year);
    set('[data-name="Services"]', c.services);
    set('[data-name="Counter"]', `${String(i + 1).padStart(2, "0")} / ${String(FEATURED.length).padStart(2, "0")}`);
    const cover = q(card, '[data-name="Cover"]');
    if (cover) cover.style.backgroundImage = `url(${A}/home/${c.cover}.jpg)`;
    link(cover, CASE_ROUTES[c.name]);
    link(q(card, '[data-name^="Button"]'), CASE_ROUTES[c.name]);
    return card;
  });
  // At rest one more card peeks out above the front one, as in Figma. It never comes to the front.
  const peek = real[3].cloneNode(true) as HTMLElement;
  peek.setAttribute("aria-hidden", "true");
  peek.querySelectorAll<HTMLElement>("[data-href]").forEach((el) => {
    delete el.dataset.href;
    el.tabIndex = -1;
  });
  const seq = [peek, ...real];
  const n = seq.length;
  const extra = STEP_PX * (n - 2);
  // The group is a flex item of the section: the pin takes its place and is taller by the
  // scroll length, so the "Our work" headline below simply moves down.
  const pin = document.createElement("div");
  pin.className = "case-pin";
  pin.style.cssText = `position:relative;flex-shrink:0;width:1140px;height:${height + extra}px;`;
  const deck = document.createElement("div");
  deck.className = "case-deck";
  deck.dataset.name = "Stack";
  deck.style.cssText = `position:sticky;width:1140px;height:${height}px;`;
  seq.forEach((card) => {
    card.classList.add("deck-card");
    card.style.left = card.style.top = "0px";
    deck.append(card);
  });
  pin.append(deck);
  group.replaceWith(pin);
  s.style.overflow = "clip";

  const [FRONT, BEHIND, UNDER] = POSES;
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  let frame = 0;
  const update = () => {
    frame = 0;
    // Rects are in screen pixels, the deck in artboard pixels: --z is the page scale between them.
    const scale = pageScale() * (Number(getComputedStyle(document.documentElement).getPropertyValue("--dz")) || 1);
    const stickTop = Math.max(96, window.innerHeight / scale / 2 - height / 2);
    deck.style.top = `${stickTop}px`;
    const scrolled = stickTop - pin.getBoundingClientRect().top / scale;
    const raw = Math.min(n - 2, Math.max(0, scrolled / STEP_PX));
    const step = Math.floor(raw);
    const p = 1 + step + ease(raw - step); // index of the card at the front
    seq.forEach((card, i) => {
      const d = i - p;
      let y: number, sc: number, dim: number, z: number, op = 1;
      if (d >= 1) {
        // waiting underneath; only the next card shows
        ({ y, s: sc, dim } = UNDER);
        z = 1;
        op = clamp(2 - d);
      } else if (d >= 0) {
        // rising to the front; it passes in front of the old front card part way
        const t = 1 - d;
        y = lerp(UNDER.y, FRONT.y, t);
        sc = lerp(UNDER.s, FRONT.s, t);
        dim = lerp(UNDER.dim, FRONT.dim, t);
        z = t > 0.35 ? 4 : 1;
      } else if (d >= -1) {
        // stepping back behind the new front card
        const t = -d;
        y = lerp(FRONT.y, BEHIND.y, t);
        sc = lerp(FRONT.s, BEHIND.s, t);
        dim = lerp(FRONT.dim, BEHIND.dim, t);
        z = 3 - t;
      } else {
        ({ y, s: sc, dim } = BEHIND);
        z = 0;
        op = clamp(2 + d);
      }
      card.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
      card.style.setProperty("--dim", dim.toFixed(3));
      card.style.zIndex = String(Math.round(z * 10));
      card.style.opacity = op.toFixed(3);
      card.style.visibility = op > 0 ? "visible" : "hidden";
    });
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
}

/**
 * Infinite horizontal loop: the row is duplicated and slides left forever. Each half holds enough sets
 * to cover the widest screen. Rows stay in flow, so they follow the card sizes of every breakpoint.
 */
function marquee(row: HTMLElement, gap: number, duration: number) {
  const kids = [...row.children] as HTMLElement[];
  if (!kids.length) return;
  const placed = kids[0].style.position === "absolute";
  const px = (v: string) => parseFloat(v) || 0;
  let set: HTMLElement[];
  let width: number;
  if (placed) {
    // Pictures laid out by hand: keep their positions inside one fixed-size box.
    const left = Math.min(...kids.map((k) => px(k.style.left)));
    const box = document.createElement("div");
    width = Math.max(...kids.map((k) => px(k.style.left) + k.offsetWidth)) - left;
    const height = Math.max(...kids.map((k) => px(k.style.top) + k.offsetHeight));
    box.style.cssText = `position:relative;flex-shrink:0;width:${width}px;height:${height}px;`;
    kids.forEach((k) => {
      k.style.left = `${px(k.style.left) - left}px`;
      box.append(k);
    });
    set = [box];
  } else {
    set = kids;
    width = kids.reduce((sum, k) => sum + k.offsetWidth + gap, 0);
  }
  const group = document.createElement("div");
  group.className = "marquee-group";
  group.style.cssText = `display:flex;flex-shrink:0;align-items:${placed ? "flex-start" : getComputedStyle(row).alignItems};column-gap:${gap}px;padding-right:${gap}px;`;
  group.append(...set);
  const sets = Math.max(1, Math.ceil(2600 / width));
  for (let n = 1; n < sets; n++) {
    set.forEach((k) => {
      const copy = k.cloneNode(true) as HTMLElement;
      copy.setAttribute("aria-hidden", "true");
      group.append(copy);
    });
  }
  const twin = group.cloneNode(true) as HTMLElement;
  twin.setAttribute("aria-hidden", "true");
  const track = document.createElement("div");
  track.className = "marquee-track";
  track.style.cssText = `display:flex;width:max-content;--marquee-duration:${duration * sets}s;`;
  track.append(group, twin);
  row.classList.add("marquee", "loop-row");
  row.style.display = "block";
  row.style.overflow = "hidden";
  row.style.height = "auto";
  row.append(track);
}

/* Testimonials from the live 925studios.co site (2026-12-18). The first three are the Figma cards. */
const MORE_TESTIMONIALS = [
  { name: "Ken G Barton", role: "CEO, Audioh", photo: "ken", quote: "Honestly Yusuf could not have done a better job, and I would love to rehire him. Attentive, has access to other team mates to solve problems... really killer hire." },
  { name: "Marti Gisbert", role: "Product Manager, Ayurveda Sofia", photo: "marti", quote: "925Studios were exceptional from the start in generating the site architecture, wireframing and generating beautiful final designs." },
  { name: "Koii Benvenutto", role: "Product Manager, Audioh", photo: "koii", quote: "925Studios were really easy to work with. Yusuf is an amazing designer and strategist. I would highly recommend anyone to work with him and his team." },
  { name: "Jay Reid", role: "Founder, Fluffy Couch", photo: "jay", quote: "925studios was great! The scope of their work was very clear and detailed. They received and executed their directives very efficiently. Very happy with the work they did." },
  { name: "Tahir", role: "Founder, Coachcode", photo: "tahir", quote: "Working with 925studios was an absolute delight! Their designs surpassed all expectations. I wholeheartedly recommend Mr. Yusuf for anyone seeking top-tier design services." },
  { name: "Jack", role: "Founder, BetterFast", photo: "jack", quote: "925studios are a very hard working agency and they respond fast. They also have really good design skills." },
  { name: "Jason Moore", role: "Founder, Cerebria Tech", photo: "jason-moore", quote: "A smooth, collaborative experience end-to-end. They turned around updates quickly, handled complexity gracefully, and delivered exceptional results. I’d definitely work with them again." },
  { name: "Saurabh", role: "Founder, Certifications.fyi", photo: "saurabh", quote: "925Studios are an excellent design team. They ask the right questions and collaborate very well to deliver projects on time. I totally recommend anyone to work with him and his team." },
  { name: "Jason", role: "Founder, Neonify", photo: "jason", quote: "Absolutely top stuff and easy to work with!" },
];

/** Testimonials: every card from the live site, looping right to left forever; arrows nudge it. */
function testimonials(page: HTMLElement) {
  const s = section(page, "Testimonials");
  const row = s && q(s, '[data-name="Cards"]');
  const template = row && (row.firstElementChild as HTMLElement | null);
  if (!s || !row || !template) return;
  MORE_TESTIMONIALS.forEach((t) => {
    const card = template.cloneNode(true) as HTMLElement;
    card.dataset.name = `Card / ${t.name}`;
    card.removeAttribute("data-node-id");
    card.querySelectorAll("[data-node-id]").forEach((el) => el.removeAttribute("data-node-id"));
    const quote = q(card, 'p[data-name="Quote"]');
    if (quote) quote.textContent = `\u201c${t.quote}\u201d`;
    const [name, role] = qa(card, '[data-name="Name"] > p');
    name.textContent = t.name;
    role.textContent = t.role;
    const photo = q(card, '[data-name^="Photo"]');
    if (photo) photo.style.backgroundImage = `url(${A}/testimonials/${t.photo}.jpg)`;
    row.append(card);
  });
  const cards = [...row.children] as HTMLElement[];
  cards.forEach((card, i) => {
    const n = q(card, '[data-name="Number"]');
    if (n) n.textContent = String(i + 1).padStart(2, "0");
    card.classList.add("t-card");
  });
  // Full bleed: the loop runs from edge to edge of the page, however wide the window is.
  row.style.width = "var(--w)";
  row.style.marginLeft = "calc(-1 * var(--pad, 150px) - var(--side))";
  row.style.paddingLeft = "var(--pad, 150px)";
  marquee(row, 24, cards.length * 7);
  const track = q(row, ".marquee-track");
  if (!track) return;
  // Arrows nudge the loop by one card; the nudge wraps so it never runs out.
  const nudge = document.createElement("div");
  nudge.className = "t-nudge";
  track.replaceWith(nudge);
  nudge.append(track);
  let offset = 0;
  const move = (dir: number) => {
    const step = cards[0].offsetWidth + 24;
    const span = cards.length * step;
    offset -= dir * step;
    nudge.style.transform = `translate3d(${offset}px,0,0)`;
    if (Math.abs(offset) >= span) {
      // jump back by a whole set once the move is done, invisible because both sets match
      window.setTimeout(() => {
        nudge.style.transition = "none";
        offset += offset < 0 ? span : -span;
        nudge.style.transform = `translate3d(${offset}px,0,0)`;
        void nudge.offsetWidth;
        nudge.style.transition = "";
      }, 650);
    }
  };
  q(s, '[data-name="Previous"]')?.addEventListener("click", () => move(-1));
  q(s, '[data-name="Next"]')?.addEventListener("click", () => move(1));
}

function loops(page: HTMLElement) {
  const logos = q(page, ':scope > [data-name="Clients"] [data-name="Logo row"]');
  if (logos) marquee(logos, 120, 30);
  const circles = q(page, ':scope > [data-name^="Gallery"] [data-name="Circles"]');
  if (circles) marquee(circles, 12, 34);
}

export function prepPage(page: HTMLElement) {
  const heroCanvas = hero(page);
  nav(page);
  showreel(page);
  caseStudy(page);
  loops(page);
  testimonials(page);
  services(page);
  howWeWork(page);
  awards(page);
  chips(page);
  affordances(page);
  lucideIcons(page);
  const bar = document.querySelector<HTMLElement>("header.site-nav");
  if (bar) lucideIcons(bar);
  faqAccordion(page, "landing");
  landingLinks(page);
  wireNav("landing");
  lazyImages(page);
  return { heroCanvas };
}

/* ------------------------------------------------------------------------------------------
 * Other pages (About, Outcomes, Services, the service pages and the industry pages).
 * Each is a Figma frame exported to src/figma/pages/<slug>.html; main.tsx picks it by URL.
 * ------------------------------------------------------------------------------------------ */

const BASE = import.meta.env.BASE_URL; // "/v1/"
const SERVICE_ROUTES: [RegExp, string][] = [
  [/^agentic websites?$/i, "services/agentic-websites/"],
  [/^mvp design$/i, "services/mvp-design/"],
  [/^(ai ux\/ui (&|and) product design|ai product design)$/i, "services/ai-product-design/"],
  [/^founder videos?$/i, "services/founder-videos/"],
  [/^branding$/i, "services/branding/"],
  [/^engineering$/i, "services/engineering/"],
  // No page yet: these open the services overview.
  [/^(ai product strategy.*|ai agent development|integration (&|and) deployment|ai application and agent development)$/i, "services/"],
];
const routeFor = (label: string) => {
  const t = label.replace(/\s+/g, " ").trim();
  const hit = SERVICE_ROUTES.find(([re]) => re.test(t));
  return hit ? BASE + hit[1] : undefined;
};

/** Makes a Figma frame act as a link (wrapping it in <a> would change the layout). */
function link(el: HTMLElement | null | undefined, href: string | undefined) {
  if (!el || !href) return;
  el.dataset.href = href;
  el.setAttribute("role", "link");
  el.tabIndex = 0;
  el.style.cursor = "pointer";
}
let linksBound = false;
function bindLinks() {
  if (linksBound) return;
  linksBound = true;
  const go = (e: Event) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-href]");
    if (!el) return;
    if (e instanceof KeyboardEvent && e.key !== "Enter") return;
    e.preventDefault();
    e.stopPropagation();
    const href = el.dataset.href!;
    if (href.startsWith("#")) {
      const page = document.querySelector<HTMLElement>(".prototype-page");
      const target = page && (q(page, `:scope > [data-name^="${href.slice(1)}"]`) ?? q(page, `:scope > [data-name*="${href.slice(1)}"]`));
      smoothTo(target);
      return;
    }
    if (/^https?:/.test(href)) window.open(href, "_blank", "noopener");
    else location.href = href;
  };
  document.addEventListener("click", go, true);
  document.addEventListener("keydown", go, true);
}

/** Nav links and dropdown items open the real pages. Used on the landing page too. */
export function wireNav(current: string) {
  const bar = document.querySelector<HTMLElement>("header.site-nav");
  if (!bar) return;
  bindLinks();
  const navEl = q(bar, '[data-name="Navigation / Desktop"]');
  link(navEl && q(navEl, '[data-name="Logo"]'), BASE);
  const top: Record<string, string> = {
    Home: BASE,
    Services: BASE + "services/",
    Outcomes: BASE + "outcomes/",
    Pricing: current === "landing" ? "#Pricing" : BASE + "#pricing",
    Blog: BASE + "blog/",
    "About us": BASE + "about/",
  };
  qa(bar, '[data-name="Links"] > *').forEach((l) => {
    const name = l.dataset.name ?? "";
    link(l, top[name]);
    const active =
      (name === "Services" && current.startsWith("services")) ||
      (name === "Outcomes" && current === "outcomes") ||
      (name === "Blog" && current.startsWith("blog")) ||
      (name === "About us" && current === "about");
    l.classList.toggle("is-current", active);
  });
  // Our work: list every case study, not only the four drawn in Figma (two columns).
  const list = q(bar, '.nav-panel[data-for="Our work"] [data-name="Case study list"]');
  if (list && !list.dataset.full) {
    list.dataset.full = "1";
    const tpl = list.lastElementChild as HTMLElement;
    [
      ["Clona", "Perps and copy trading app"],
      ["MARA", "AI reputation platform for hotels"],
      ["Ayurveda Sofia", "Clinic website and booking flow"],
      ["Offa", "Real estate deal marketplace"],
      ["Tenset", "Web3 pitch decks and social"],
    ].forEach(([title, desc], i) => {
      const row = tpl.cloneNode(true) as HTMLElement;
      row.dataset.name = title;
      row.removeAttribute("data-href");
      const set = (sel: string, v: string) => { const el = q(row, sel); if (el) el.textContent = v; };
      set('[data-name="Index"]', String(5 + i).padStart(2, "0"));
      set('[data-name="Title"]', title);
      set('[data-name="Description"]', desc);
      list.append(row);
    });
    list.style.display = "grid";
    list.style.gridTemplateColumns = "1fr 1fr";
    list.style.columnGap = "4px";
    list.style.alignContent = "start";
  }
  // Dropdown panels: items are instances named after their title.
  qa(bar, ".nav-panel [data-name]").forEach((el) => {
    const name = el.dataset.name ?? "";
    if (el.closest("[data-href]")) return;
    const service = el.closest('.nav-panel[data-for="Services"]') ? routeFor(name) : undefined;
    const work = el.closest('.nav-panel[data-for="Our work"]') ? CASE_ROUTES[name === "Featured" ? "Arentha" : name] : undefined;
    const href =
      service ??
      work ??
      ({
        "View all services": BASE + "services/",
        "About us": BASE + "about/",
        "See outcomes": BASE + "outcomes/",
        "View all case studies": BASE + "#Case study",
      } as Record<string, string>)[name];
    if (href && el.children.length) link(el, href);
  });
}

const LIVE = "https://www.925studios.co/";
/** Landing page links: success stories, industries, articles, socials and the legal pages. */
/** Footer links on the other pages (the landing page has its own list). */
function footerLinks(page: HTMLElement) {
  const labels: Record<string, string> = {
    Home: BASE,
    Services: BASE + "services/",
    "About us": BASE + "about/",
    Pricing: BASE + "#pricing",
    Blog: BASE + "blog/",
    Blogs: BASE + "blog/",
    Contact: "#Let's Talk",
  };
  qa(page, '[data-name^="Column ·"] > p').forEach((el) => link(el, labels[(el.textContent ?? "").trim()]));
}

function landingLinks(page: HTMLElement) {
  const about = section(page, "About");
  if (about) {
    ["Ayurveda Sofia", "Offa", "MARA"].forEach((name, i) => link(qa(about, '[data-name^="Stat /"]')[i], CASE_ROUTES[name]));
  }
  const rows = qa(page, ':scope > [data-name^="Blog · V2"] [data-name="Article row"]');
  ["fintech", "ai-products", "real-estate", "web3"].forEach((slug, i) => link(rows[i], `${BASE}industries/${slug}/`));

  const blog = section(page, "Blog · V3");
  if (blog) {
    link(q(blog, '[data-name="Header"] [data-name="Button"]'), BASE + "blog/");
    const posts = ["ai-product-design-from-4000", "best-boutique-design-studios", "agentic-ux-design-studios", "website-design-vs-development"];
    qa(blog, '[data-name="Article card"]').forEach((card, i) => link(card, posts[i] && postUrl(posts[i])));
  }
  const labels: Record<string, string> = {
    Instagram: "https://www.instagram.com/9two5studios",
    Behance: "https://www.behance.net/mohammadyusuf18",
    "Twitter / X": "https://twitter.com/925studios",
    "alan@925studios.co": "mailto:alan@925studios.co",
    Home: "#Hero",
    Services: BASE + "services/",
    "About us": BASE + "about/",
    Pricing: "#V7",
    Blog: BASE + "blog/",
    Blogs: BASE + "blog/",
    "Our work": "#Case study",
    "Privacy Policy": LIVE + "legal/privacy-policy",
    "Terms of Service": LIVE + "legal/terms-of-service",
    Contact: "#Let's Talk",
  };
  qa(page, '[data-name="Social"] > p, [data-name^="Column ·"] > p').forEach((el) => link(el, labels[(el.textContent ?? "").trim()]));

  // "Case studies": opens the Our work menu, which lists every project.
  const all = q(page, '[data-name="Count link"]');
  const work = document.querySelector<HTMLElement>('header.site-nav [data-name="Our work"]');
  if (all && work) {
    all.style.cursor = "pointer";
    all.addEventListener("click", (e) => {
      e.stopPropagation();
      work.dispatchEvent(new MouseEvent("mouseenter"));
    });
  }
}

/** Case study detail pages, keyed by project name as it appears in Figma. */
export const CASE_ROUTES: Record<string, string> = {
  Arentha: BASE + "case-studies/arentha/",
  Scope: BASE + "case-studies/scope/",
  VitaShield: BASE + "case-studies/vitashield/",
  SOIN: BASE + "case-studies/soin/",
  Clona: BASE + "case-studies/clona/",
  MARA: BASE + "case-studies/mara/",
  "Ayurveda Sofia": BASE + "case-studies/ayurveda-sofia/",
  Offa: BASE + "case-studies/offa/",
  Tenset: BASE + "case-studies/tenset/",
};

/** FAQ: a real accordion. Closed items get their answer from the service copy PDFs. */
function faqAccordion(page: HTMLElement, kind: string) {
  const answers = { ...Object.values(FAQ_ANSWERS as Record<string, Record<string, string>>).reduce((a, b) => ({ ...a, ...b }), {}), ...(FAQ_ANSWERS as Record<string, Record<string, string>>)[kind.replace(/^services-/, "")] };
  const faqSection = qa(page, ":scope > div[data-name]").find((s) => /FAQ/.test(s.dataset.name ?? ""));
  const items = [
    ...qa(page, '[data-name="Item / open"], [data-name="Item / closed"]'),
    ...(faqSection ? qa(faqSection, '[data-name^="Item "]').filter((i) => /^Item \d+$/.test(i.dataset.name ?? "")) : []),
  ];
  if (!items.length) return;
  const openItem = items.find((i) => i.dataset.name === "Item / open");
  const template = openItem ? q(openItem, ':scope > [data-name="Answer"]') : null;
  const makeIcon = (old: HTMLElement | null) => {
    if (!old) return;
    const icon = document.createElement("span");
    icon.className = "faq-icon";
    icon.dataset.name = "Lucide / plus-minus";
    old.replaceWith(icon);
  };
  items.forEach((item) => {
    let open = item.dataset.name === "Item / open";
    item.dataset.name = "Item / faq";
    item.classList.add("faq-item");
    const oldIcon = q(item, '[data-name="Icon / plus"], [data-name="Icon / minus"], [data-name="Lucide / plus"]');
    const iconSize = oldIcon?.offsetWidth || 16;
    makeIcon(oldIcon);
    q(item, ".faq-icon")?.style.setProperty("--faq-icon", `${iconSize}px`);
    let ans = q(item, ':scope > [data-name="Answer"]');
    // Industry FAQs: the open item holds its answer as a plain sibling of the question row.
    const extra = [...item.children].filter((c) => (c as HTMLElement).dataset.name !== "Question" && !c.contains(q(item, ".faq-icon"))) as HTMLElement[];
    if (!ans && extra.length && q(item, ':scope > [data-name="Question"]')) {
      ans = extra[0];
      open = true;
    }
    if (!ans) {
      const question = (q(item, '[data-name="Question"]') ?? q(item, ':scope > [data-name="Row"] > p'))?.textContent?.trim() ?? "";
      const text = answers[question];
      if (!text) return; // no copy for this one: it stays a closed row, as in Figma
      if (template) {
        ans = template.cloneNode(true) as HTMLElement;
      } else {
        ans = document.createElement("div");
        ans.className = "f";
        ans.dataset.name = "Answer";
        ans.style.cssText = "flex-shrink:0;align-self:stretch;display:flex;padding:0 40px 0 0;";
        ans.innerHTML = `<p style="flex:1 1 0;min-width:0;font-family:'Instrument Sans';font-size:16px;font-weight:400;line-height:1.6;letter-spacing:-0.01em;color:#ababab;"></p>`;
      }
      const p = q(ans, "p");
      if (p) p.textContent = text;
      item.append(ans);
    }
    if (!ans) return;
    ans.classList.add("faq-answer");
    item.style.setProperty("--faq-gap", item.style.rowGap || "0px");
    item.classList.toggle("is-open", open);
    if (!open) ans.style.height = "0px";
    item.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      items.forEach((other) => other !== item && other.classList.contains("is-open") && toggle(other, false));
      toggle(item, willOpen);
    });
  });
  function toggle(item: HTMLElement, on: boolean) {
    const ans = q(item, ".faq-answer");
    if (!ans) return;
    const h = ans.scrollHeight;
    item.classList.toggle("is-open", on);
    if (on) {
      ans.style.height = "0px";
      void ans.offsetHeight;
      ans.style.height = `${h}px`;
      ans.addEventListener("transitionend", () => item.classList.contains("is-open") && (ans.style.height = ""), { once: true });
    } else {
      ans.style.height = `${h}px`;
      void ans.offsetHeight;
      ans.style.height = "0px";
    }
  }
}

/** Groups of cards/cells slide up one after another; large pictures ease in. Replays on re-entry. */
function entrances(page: HTMLElement) {
  const groups = new Set<HTMLElement>();
  const sections = qa(page, ":scope > div[data-name]");
  sections.forEach((s, si) => {
    if (si === 0) return; // hero has its own intro
    qa(s, "div.f").forEach((el) => {
      if (el.closest(".marquee, .st-group, .faq-item")) return;
      const kids = [...el.children].filter((k) => k instanceof HTMLElement && k.classList.contains("f")) as HTMLElement[];
      if (kids.length < 2 || kids.length > 12 || kids.length !== el.children.length) return;
      const ok = kids.every((k) => k.offsetWidth >= 120 && k.offsetHeight >= 64);
      if (!ok) return;
      const flowing = getComputedStyle(el).display.includes("flex") || getComputedStyle(el).display.includes("grid");
      const looksLikeCards = kids.some((k) => getComputedStyle(k).backgroundColor !== "rgba(0, 0, 0, 0)" || k.style.borderRadius || k.style.backgroundImage || k.style.border);
      if (!flowing || (!looksLikeCards && kids.length < 3)) return;
      el.classList.add("st-group");
      kids.forEach((k, i) => {
        k.classList.add("st-item");
        k.style.setProperty("--st-i", String(i));
      });
      groups.add(el);
    });
    // Large pictures not already in a group
    qa(s, "div.f").forEach((el) => {
      if (!el.style.backgroundImage.includes("url(") || el.closest(".st-item, .marquee")) return;
      if (el.offsetWidth < 240 || el.offsetHeight < 160) return;
      if (q(el, ".st-group")) return;
      el.classList.add("img-reveal");
      groups.add(el);
    });
  });
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.remove("st-pending");
        else if (e.boundingClientRect.top > 0) e.target.classList.add("st-pending");
      }),
    { root: document, threshold: 0, rootMargin: "0px 0px -12% 0px" },
  );
  groups.forEach((g) => {
    const r = g.getBoundingClientRect();
    if (r.top > window.innerHeight) g.classList.add("st-pending");
    io.observe(g);
  });
}

/** Hero of each page: slow drift on its artwork. */
function subHero(page: HTMLElement) {
  const s = q(page, ":scope > div[data-name]");
  if (!s) return;
  s.classList.add("sub-hero");
  const art = qa(s, "div.f")
    .filter((el) => el.style.backgroundImage.includes("url(") && el.offsetWidth > 500)
    .sort((a, b) => b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight)[0];
  art?.classList.add("hero-drift");
}

/** Other services list: hover lights a row, click opens that service page. */
function otherServices(page: HTMLElement) {
  const s = q(page, ':scope > [data-name="Other services"]');
  if (!s) return;
  s.classList.add("services-interactive");
  const numbers = qa(s, '[data-name="Numbers"] > *');
  const names = qa(s, '[data-name="Service names"] > *');
  const detail = q(s, '[data-name="Active service detail"]');
  const initial = names.findIndex((n) => /252, 252, 252|fcfcfc/i.test(n.querySelector("p")?.style.color ?? ""));
  // The picture, copy and tags follow the hovered service (its case study pictures).
  const frame = detail && q(detail, '[data-name^="Image"]');
  const src = bgUrl(frame ?? null);
  if (frame && src) {
    const img = document.createElement("img");
    img.alt = "";
    img.src = src;
    img.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;";
    frame.style.position = frame.style.position || "relative";
    frame.style.backgroundImage = "none";
    frame.append(img);
  }
  const swap = createImageSwapper(frame ?? null);
  const description = detail && q(detail, '[data-name="Description"]');
  const tagEls = detail ? qa(detail, '[data-name="Tag"] > p') : [];
  reserveHeight(description, SERVICES.map((sv) => sv.text));
  const serviceOf = (row: HTMLElement) => {
    const href = routeFor(row.dataset.name ?? row.textContent ?? "") ?? "";
    return SERVICES.find((sv) => href.endsWith(sv.href));
  };
  const set = (i: number) => {
    [numbers, names].forEach((list) => list.forEach((r, j) => r.classList.toggle("is-active", j === i)));
    const sv = names[i] && serviceOf(names[i]);
    if (sv) {
      swap(sv.images[0]);
      if (description) description.textContent = sv.text;
      tagEls.forEach((t, k) => (t.textContent = sv.tags[k] ?? ""));
    }
    if (detail) {
      detail.classList.remove("is-switching");
      void detail.offsetWidth;
      detail.classList.add("is-switching");
    }
  };
  names.forEach((row, i) => {
    row.addEventListener("pointerenter", () => set(i));
    link(row, routeFor(row.dataset.name ?? row.textContent ?? ""));
    if (numbers[i]) numbers[i].addEventListener("pointerenter", () => set(i));
  });
  set(Math.max(0, initial));
}

/** Use cases: the five tall cards work as a horizontal accordion; the clicked card opens. */
function useCases(page: HTMLElement) {
  const s = qa(page, ":scope > div[data-name]").find((x) => /^Use cases/.test(x.dataset.name ?? ""));
  if (!s) return;
  const cards = qa(s, ':scope > [data-name^="Use case ·"]');
  const open = cards.find((c) => /\(open\)/.test(c.dataset.name ?? ""));
  if (!open || cards.length < 2) return;
  const closedW = cards.find((c) => c !== open)?.offsetWidth ?? 143;
  const openW = open.offsetWidth;
  const left0 = Math.min(...cards.map((c) => parseFloat(c.style.left) || 0));
  const gap = (parseFloat(cards[1].style.left) || 0) - (parseFloat(cards[0].style.left) || 0) - cards[0].offsetWidth;
  const body = [...open.children].filter((c) => !(c as HTMLElement).style.transform) as HTMLElement[];
  const textTpl = body.find((c) => c.tagName === "P");
  const linkTpl = body.find((c) => c.dataset.name === "Link");
  const label = (c: HTMLElement) => (c.querySelector("p")?.textContent ?? "").trim();
  cards.forEach((card) => {
    card.classList.add("use-case");
    if (card === open) {
      body.forEach((b) => b.classList.add("use-case-body"));
      return;
    }
    const text = (USE_CASES as Record<string, string>)[label(card)];
    if (!text || !textTpl) return;
    const t = textTpl.cloneNode(true) as HTMLElement;
    t.textContent = text;
    t.classList.add("use-case-body");
    card.append(t);
    // Longer copy grows upwards so it never runs into the link below it.
    const bottom = (parseFloat(textTpl.style.top) || 0) + textTpl.offsetHeight;
    if (t.offsetHeight > textTpl.offsetHeight) t.style.top = `${bottom - t.offsetHeight}px`;
    if (linkTpl) {
      const l = linkTpl.cloneNode(true) as HTMLElement;
      l.classList.add("use-case-body");
      const lp = l.querySelector("p");
      if (lp && /^Explore /.test(lp.textContent ?? "")) lp.textContent = "See how it works";
      card.append(l);
    }
    qa(card, ':scope > [data-name="Icon"]').forEach((i) => i.classList.add("use-case-icon"));
  });
  // The open card wears the open gradient; the card it replaces hands its strip gradient on.
  const openBg = open.style.background;
  const stripBg = new Map(cards.map((c) => [c, c.style.background]));
  const set = (active: HTMLElement) => {
    let x = left0;
    cards.forEach((c) => {
      const on = c === active;
      c.style.background = on ? openBg : c === open ? stripBg.get(active) ?? "" : stripBg.get(c) ?? "";
      c.classList.toggle("is-open", on);
      c.style.left = `${x}px`;
      c.style.width = `${on ? openW : closedW}px`;
      x += (on ? openW : closedW) + gap;
    });
  };
  cards.forEach((c) => {
    c.style.cursor = "pointer";
    c.addEventListener("click", () => set(c));
  });
  set(open);
}

/** Services overview: every card opens its service page, and the round arrow from the
 * first card in Figma follows the cursor over whichever card image is hovered. */
function serviceCards(page: HTMLElement) {
  const grid = q(page, ':scope > [data-name^="Services list"] [data-name="Grid"]');
  if (!grid) return;
  const arrow = q(grid, '[data-name="Arrow · link"]');
  if (arrow) {
    const size = arrow.offsetWidth || 88;
    arrow.remove();
    qa(grid, ':scope > * > [data-name="Image"]').forEach((img) => {
      img.style.position = "relative";
      img.style.overflow = "hidden";
      const dot = document.createElement("span");
      dot.className = "card-arrow";
      dot.style.cssText = `width:${size}px;height:${size}px;`;
      dot.innerHTML = lucide("arrow-up-right", 40, "#171819", 1.8);
      img.append(dot);
      let x = img.offsetWidth / 2;
      let y = img.offsetHeight / 2;
      let tx = x;
      let ty = y;
      let raf = 0;
      const place = () => {
        x += (tx - x) * 0.18;
        y += (ty - y) * 0.18;
        dot.style.translate = `${x - size / 2}px ${y - size / 2}px`;
        raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(place) : 0;
      };
      img.addEventListener("pointerenter", (e) => {
        const r = img.getBoundingClientRect();
        const z = r.width / img.offsetWidth || 1;
        x = tx = (e.clientX - r.left) / z;
        y = ty = (e.clientY - r.top) / z;
        place();
        img.classList.add("is-hover");
      });
      img.addEventListener("pointermove", (e) => {
        const r = img.getBoundingClientRect();
        const z = r.width / img.offsetWidth || 1;
        tx = (e.clientX - r.left) / z;
        ty = (e.clientY - r.top) / z;
        if (!raf) raf = requestAnimationFrame(place);
      });
      img.addEventListener("pointerleave", () => img.classList.remove("is-hover"));
    });
  }
  [...grid.children].forEach((card) => {
    const el = card as HTMLElement;
    const title = qa(el, "p").map((p) => p.textContent ?? "").find((t) => routeFor(t));
    link(el, title ? routeFor(title) : undefined);
  });
}

/*
 * Case study figures feel live, like the coded Scope screens: each picture wipes in, the
 * layers inside it (background, then each screen) rise one after another, it tilts towards
 * the cursor with a soft glare, and a click opens it full size.
 */
function caseFigures(page: HTMLElement) {
  const sections = qa(page, ":scope > div[data-name]").slice(1);
  const hasText = (el: HTMLElement) => !!q(el, "p, h1, h2, h3, h4, h5");
  const isImg = (el: HTMLElement) => el.style.background.includes("url(") || el.style.backgroundImage.includes("url(");
  const figs: HTMLElement[] = [];
  sections.forEach((s) => {
    if (/FAQ|Footer|Gallery|Relevant|Let/.test(s.dataset.name ?? "")) return;
    qa(s, "div.f").forEach((el) => {
      if (!isImg(el) || el.offsetWidth < 280 || el.offsetHeight < 200) return;
      let fig = el;
      for (let p = fig.parentElement; p && p !== s; p = p.parentElement) {
        if (p.offsetWidth > 1160 || p.offsetHeight > Math.max(fig.offsetHeight, el.offsetHeight) * 1.08 + 4 || hasText(p)) break;
        fig = p;
      }
      if (!figs.some((f) => f.contains(fig))) {
        for (let i = figs.length - 1; i >= 0; i--) if (fig.contains(figs[i])) figs.splice(i, 1);
        figs.push(fig);
      }
    });
  });
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const f = e.target as HTMLElement;
        if (e.isIntersecting) f.classList.add("fig-in");
        else if (e.boundingClientRect.top > 0) f.classList.remove("fig-in");
      }),
    { threshold: 0.12 },
  );
  figs.forEach((fig) => {
    fig.classList.remove("img-reveal", "st-pending");
    qa(fig, ".img-reveal").forEach((x) => x.classList.remove("img-reveal", "st-pending"));
    fig.classList.add("case-fig");
    if (getComputedStyle(fig).position === "static") fig.style.position = "relative";
    // layers: every picture inside the figure, largest (the backdrop) first
    const layers = [fig, ...qa(fig, "div.f")].filter((x) => isImg(x) && x.offsetWidth >= 60);
    layers.sort((a, b) => b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight);
    if (layers.length > 1) layers.slice(1).forEach((l, i) => { if (l !== fig) { l.classList.add("fig-layer"); l.style.setProperty("--fl", String(i)); } });
    const glare = document.createElement("span");
    glare.className = "fig-glare";
    fig.append(glare);
    io.observe(fig);
    fig.addEventListener("pointermove", (e) => {
      const r = fig.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      fig.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      fig.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      fig.style.setProperty("--rx", `${((0.5 - y) * 5).toFixed(2)}deg`);
      fig.style.setProperty("--ry", `${((x - 0.5) * 6).toFixed(2)}deg`);
      fig.classList.add("is-hover");
    });
    fig.addEventListener("pointerleave", () => {
      fig.classList.remove("is-hover");
      fig.style.setProperty("--rx", "0deg");
      fig.style.setProperty("--ry", "0deg");
    });
    fig.addEventListener("click", () => openFigure(fig));
  });
}

function openFigure(fig: HTMLElement) {
  const box = document.createElement("div");
  box.className = "fig-lightbox";
  const w = Number(fig.dataset.dw) || fig.offsetWidth, h = Number(fig.dataset.dh) || fig.offsetHeight;
  const k = Math.min((window.innerWidth * 0.9) / w, (window.innerHeight * 0.88) / h, 1.6);
  const clone = fig.cloneNode(true) as HTMLElement;
  clone.classList.remove("case-fig", "is-hover");
  clone.classList.add("fig-in");
  clone.style.cssText += `;position:relative;left:auto;top:auto;margin:0;width:${w}px;height:${h}px;zoom:1;flex-shrink:0;transform:scale(${k});`;
  qa(clone, "[data-bg]").forEach((el) => {
    el.style.backgroundImage = el.dataset.bg ?? "";
  });
  q(clone, ".fig-glare")?.remove();
  const frame = document.createElement("div");
  frame.className = "fig-lightbox-frame";
  frame.style.cssText = `width:${w * k}px;height:${h * k}px;`;
  clone.style.transformOrigin = "0 0";
  frame.append(clone);
  box.append(frame);
  const close = () => {
    box.classList.remove("is-open");
    (window as unknown as { __lenis?: { start(): void } }).__lenis?.start();
    setTimeout(() => box.remove(), 350);
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
  box.addEventListener("click", close);
  document.addEventListener("keydown", onKey);
  document.body.append(box);
  (window as unknown as { __lenis?: { stop(): void } }).__lenis?.stop();
  requestAnimationFrame(() => box.classList.add("is-open"));
}

export function prepSubpage(page: HTMLElement, kind: string) {
  // The site nav replaces the nav drawn inside each page's hero (its space stays).
  qa(page, '[data-name="Nav"], [data-name^="Nav ("]').forEach((n) => (n.style.visibility = "hidden"));
  const holder = document.createElement("div");
  holder.innerHTML = navHtml;
  const navEl = holder.firstElementChild as HTMLElement;
  page.prepend(navEl);
  nav(page);
  wireNav(kind);
  const fillBlog = blogPage(page, kind);
  footerLinks(page);
  subHero(page);
  faqAccordion(page, kind);
  useCases(page);
  otherServices(page);
  serviceCards(page);
  qa(page, '[data-name="Gallery strip (scrolls)"]').forEach((strip) => marquee(strip, 24, 40));
  chips(page);
  affordances(page);
  lucideIcons(page);
  const bar = document.querySelector<HTMLElement>("header.site-nav");
  if (bar) lucideIcons(bar);
  entrances(page);
  if (kind.startsWith("case-studies-")) caseFigures(page);
  qa(page, '[data-name="Red strip"]').forEach((strip) => marquee(strip, 32, 40));
  lazyImages(page);
  // The 404 section is hand-written with its own small-screen rules, so adaptPage() must not touch it.
  const missing = kind === "404" ? q(page, ":scope > .nf") : null;
  const after = missing?.nextSibling ?? null;
  missing?.remove();
  adaptPage(page);
  if (missing) {
    page.insertBefore(missing, after);
    setupNotFound(missing);
  }
  fillBlog?.();
  return { heroCanvas: null as null | { mount: HTMLElement; src: string } };
}
