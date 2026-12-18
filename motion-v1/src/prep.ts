// Turns the static Figma export (src/figma/landing.html, frame 2444:202) into the live page:
// it adds the hooks the motion layer (interactions.ts + index.css) looks for, and builds the
// pieces that only exist in code: the liquid hero, the showreel player, the sticky case stack,
// the swapping "Our work" pill, the jumping owl, the award tiles and the nav dropdowns.
import navServices from "./figma/dd-services.html?raw";
import navWork from "./figma/dd-work.html?raw";
import navAbout from "./figma/dd-about.html?raw";

import { lucideIcons } from "./icons";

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
  if (cards.length === 3 && group) buildDeck(s, group, cards);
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

function buildDeck(s: HTMLElement, group: HTMLElement, cards: HTMLElement[]) {
  // Figma draws the front card last: order the cards front, behind, under.
  const byWidth = [...cards].sort((a, b) => b.offsetWidth - a.offsetWidth);
  const extra = STEP_PX * (byWidth.length - 1);
  const height = group.offsetHeight || 664;
  // The group is a flex item of the section: the pin takes its place and is taller by the
  // scroll length, so the "Our work" headline below simply moves down.
  const pin = document.createElement("div");
  pin.className = "case-pin";
  pin.style.cssText = `position:relative;flex-shrink:0;width:1140px;height:${height + extra}px;`;
  const deck = document.createElement("div");
  deck.className = "case-deck";
  deck.dataset.name = "Stack";
  deck.style.cssText = `position:sticky;top:max(96px, calc(50vh - ${height / 2}px));width:1140px;height:${height}px;`;
  byWidth.forEach((card) => {
    const w = card.offsetWidth;
    card.classList.add("deck-card");
    card.style.left = card.style.top = "0px";
    card.style.opacity = "1";
    card.style.zoom = String(1140 / w);
    card.dataset.zoom = String(1140 / w);
    deck.append(card);
  });
  pin.append(deck);
  group.replaceWith(pin);
  s.style.overflow = "clip";

  const n = byWidth.length;
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let frame = 0;
  const update = () => {
    frame = 0;
    const stickTop = Math.max(96, window.innerHeight / 2 - height / 2);
    const scrolled = stickTop - pin.getBoundingClientRect().top;
    const p = Math.min(n - 1, Math.max(0, scrolled / STEP_PX));
    const step = Math.floor(p);
    const t = ease(p - step);
    byWidth.forEach((card, i) => {
      // slot this card is in at the start of the step, and where it goes next
      const from = (i - step + n * 3) % n;
      const fromPose = POSES[from];
      const toIdx = from === 2 ? 0 : from === 0 ? 1 : 2; // under -> front, front -> behind, behind -> under
      const toPose = POSES[toIdx];
      const y = lerp(fromPose.y, toPose.y, t);
      const sc = lerp(fromPose.s, toPose.s, t);
      // the rising card passes in front of the old front card halfway through
      let z = fromPose.z;
      if (from === 2) z = t > 0.35 ? 4 : 1;
      card.style.transform = `translate3d(0, ${(y / Number(card.dataset.zoom || 1)).toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
      card.style.setProperty("--dim", lerp(fromPose.dim, toPose.dim, t).toFixed(3));
      card.style.zIndex = String(z);
    });
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
}

/** Infinite horizontal loop: the row is duplicated and slides left forever (pauses on hover). */
function marquee(row: HTMLElement, gap: number, duration: number) {
  const kids = [...row.children] as HTMLElement[];
  if (!kids.length) return;
  const left = Math.min(...kids.map((k) => (k.style.position === "absolute" ? parseFloat(k.style.left) || 0 : k.offsetLeft)));
  const right = Math.max(...kids.map((k) => (k.style.position === "absolute" ? (parseFloat(k.style.left) || 0) : k.offsetLeft) + k.offsetWidth));
  const width = right - left + gap;
  const makeGroup = () => {
    const g = document.createElement("div");
    g.className = "marquee-group";
    g.style.cssText = `position:relative;flex-shrink:0;width:${width}px;height:${h}px;`;
    return g;
  };
  const spots0 = kids.map((k) => (k.style.position === "absolute" ? parseFloat(k.style.top) || 0 : k.offsetTop) + k.offsetHeight);
  const h = Math.max(row.offsetHeight, ...spots0);
  const g1 = makeGroup();
  // Measure every item before moving any: moving one out of a flex row shifts the rest.
  const spots = kids.map((k) => ({
    x: (k.style.position === "absolute" ? parseFloat(k.style.left) || 0 : k.offsetLeft) - left,
    y: k.style.position === "absolute" ? parseFloat(k.style.top) || 0 : k.offsetTop,
  }));
  kids.forEach((k, i) => {
    const { x, y } = spots[i];
    k.style.position = "absolute";
    k.style.left = `${x}px`;
    k.style.top = `${y}px`;
    g1.append(k);
  });
  const g2 = g1.cloneNode(true) as HTMLElement;
  g2.setAttribute("aria-hidden", "true");
  const track = document.createElement("div");
  track.className = "marquee-track";
  track.style.cssText = `display:flex;width:max-content;--marquee-duration:${duration}s;`;
  track.append(g1, g2);
  row.classList.add("marquee", "loop-row");
  row.style.display = "block";
  row.style.overflow = "hidden";
  row.style.height = `${h}px`;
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
  // Full bleed: the loop runs from edge to edge of the 1440 page.
  row.style.width = "1440px";
  row.style.marginLeft = "-150px";
  row.style.paddingLeft = "150px";
  marquee(row, 24, cards.length * 7);
  const track = q(row, ".marquee-track");
  if (!track) return;
  // Arrows nudge the loop by one card; the nudge wraps so it never runs out.
  const nudge = document.createElement("div");
  nudge.className = "t-nudge";
  track.replaceWith(nudge);
  nudge.append(track);
  const step = 548 + 24;
  const span = cards.length * step;
  let offset = 0;
  const move = (dir: number) => {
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
  return { heroCanvas };
}
