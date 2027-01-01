import { lucide } from "./icons";
import { reserveHeight, smoothTo } from "./scroll";
// Click behaviour for the static design markup, wired with event delegation so the
// generated JSX stays untouched. Visual hover/press states live in index.css.

const BUTTON_SELECTOR = [
  '[data-name^="Button"]',
  '[data-name="Primary"]',
  '[data-name="Circle · +"]',
  '[data-name="Prev"]',
  '[data-name="Next"]',
  '[data-name="Previous"]',
  '[data-name="Fullscreen"]',
  ".showreel-thumb",
].join(", ");

// Everything that moves, scales or casts a shadow on hover.
const HOVER_SELECTOR = [
  BUTTON_SELECTOR,
  '[data-name^="Chip"]',
  '[data-name="Tag"]',
  '[data-name^="Gallery card"]',
  '[data-name="Article card"]',
  '[data-name^="Card /"]',
  '[data-name^="Row ·"]',
  '[data-name^="Item /"]',
  '[data-name="Read link"]',
  '[data-name^="Photo ·"]',
].join(", ");

// Frames whose clipping is intentional: the section edge, moving strips, and image frames.
const KEEP_CLIP =
  '.marquee, [data-name="Player"], [data-name="Cover"], [data-name="Thumbnail"], [data-name="Panel"]';

/*
 * The Figma export wraps most frames in `overflow: clip`, which cuts off hover lift,
 * scale and shadows. Release clipping on the wrappers between each hover target and
 * its section; the section itself keeps clipping so full-bleed art stays contained.
 */
function releaseHoverClipping(page: HTMLElement) {
  const released = new Set<HTMLElement>();
  page.querySelectorAll<HTMLElement>(HOVER_SELECTOR).forEach((target) => {
    let node = target.parentElement;
    while (node && node.parentElement !== page && node !== page) {
      // Rounded frames clip to draw their corners (e.g. the banner card), so keep them.
      if (node.matches(KEEP_CLIP) || getComputedStyle(node).borderTopLeftRadius !== "0px") break;
      if (!released.has(node) && getComputedStyle(node).overflow !== "visible") {
        released.add(node);
      }
      node = node.parentElement;
    }
  });
  released.forEach((node) => node.classList.add("hover-unclip"));
}

const LINK_SELECTOR =
  '[data-name="Links"] > p, [data-name^="Column ·"] > p, [data-name="Read link"], [data-name="Social"] > p';

// Link / button label → section it scrolls to (matched by section data-name prefix).
const SCROLL_TARGETS: Record<string, string> = {
  home: "Hero",
  services: "Services",
  "our works": "Case study",
  "our work": "Case study",
  blogs: "Blog",
  "about us": "About",
  "book a call": "Let's Talk",
  "book a session": "Let's Talk",
  "start a project": "Let's Talk",
  "start a conversation": "Let's Talk",
  "let's talk": "Let's Talk",
  "let’s talk": "Let's Talk",
};

function spawnRipple(target: HTMLElement, event: PointerEvent) {
  const bounds = target.getBoundingClientRect();
  const size = Math.max(bounds.width, bounds.height) * 2;
  const ripple = document.createElement("span");
  ripple.className = "click-ripple";
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - bounds.left - size / 2}px`;
  ripple.style.top = `${event.clientY - bounds.top - size / 2}px`;
  target.classList.add("has-ripple");
  target.append(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
}

function scrollToSection(page: HTMLElement, label: string) {
  const prefix = SCROLL_TARGETS[label.trim().toLowerCase()];
  if (!prefix) return false;
  const section =
    page.querySelector<HTMLElement>(`:scope > [data-name^="${prefix}"]`) ??
    page.querySelector<HTMLElement>(`:scope > [data-name*="${prefix}"]`);
  smoothTo(section);
  return Boolean(section);
}

// Service rows in design order. Each row shows the case study pictures from its own
// service page (the "Case study" gallery strip in Figma), plus its own copy and tags.
const A = `${import.meta.env.BASE_URL}assets`;
type Service = { images: string[]; text: string; tags: string[]; href: string };
export const SERVICES: Service[] = [
  {
    images: [`${A}/fig/36eb4d427c7378a0c8e47da9eddc30429515ca8e.jpg`, `${A}/fig/ec4a1aa6147e4b7a4097da69bf6a6dd668c98c82.jpg`, `${A}/fig/3872cf32968a252320e10be0f6e3691e8782d9f2.jpg`],
    text: "For startups whose buyers ask ChatGPT before they visit a site. Outcome: a Framer or Webflow site AI engines can read and cite, designed to turn visitors into calls.",
    tags: ["BUILT TO BE CITED", "DESIGNED TO CONVERT", "FRAMER & WEBFLOW"],
    href: "services/agentic-websites/",
  },
  {
    images: [`${A}/fig/d7cd75fac9192e7e5f674dae0edb09ca1c84a37c.jpg`, `${A}/fig/161c12ddcb65abb711202586c7f4f38c4d8a8f6c.jpg`, `${A}/fig/233d2a9f5c4821bb708d90f041d233fb64843925.jpg`],
    text: "For founders validating a new product. Outcome: an MVP designed, tested and ready to launch fast, with room to grow after day one.",
    tags: ["BUILD LEAN", "BUILT FOR NOW AND NEXT", "FASTER TO MARKET"],
    href: "services/mvp-design/",
  },
  {
    images: [`${A}/fig/e7a0bcdaac9d78fed30e7940c4fe32c41318bb40.jpg`, `${A}/fig/8c18957ef17e60ca7be4a3167fe0925766cc9601.jpg`, `${A}/fig/161c12ddcb65abb711202586c7f4f38c4d8a8f6c.jpg`],
    text: "For startups adding AI to a product people already use. Outcome: AI features users trust, act on and leave running, designed inside your design system.",
    tags: ["JOBS TO BE DONE", "USER FLOWS", "AI INTERFACES"],
    href: "services/ai-product-design/",
  },
  {
    images: [`${A}/fig/a5f58ae87125de84a272cabd8c523d024591c043.jpg`, `${A}/fig/3872cf32968a252320e10be0f6e3691e8782d9f2.jpg`, `${A}/fig/ec4a1aa6147e4b7a4097da69bf6a6dd668c98c82.jpg`],
    text: "For founders whose product is hard to explain on a landing page. Outcome: a short film that tells your story, cut for every channel you use.",
    tags: ["STORY AND SCRIPT", "FILMING AND EDIT", "CUTS FOR EVERY CHANNEL"],
    href: "services/founder-videos/",
  },
  {
    images: [`${A}/fig/b3f7666f1d998d7a7220c3e2d854f814d014b66a.jpg`, `${A}/fig/0142b9a90120b97d5d3a8fc9609e66d961f127c2.jpg`, `${A}/fig/3872cf32968a252320e10be0f6e3691e8782d9f2.jpg`],
    text: "For AI startups that refuse to look like every other demo. Outcome: positioning, a visual identity and guidelines your team can use everywhere.",
    tags: ["POSITIONING", "VISUAL IDENTITY", "BRAND GUIDELINES"],
    href: "services/branding/",
  },
  {
    images: [`${A}/fig/b42234e4e4daaf5cf3ca35acd326865279ea5dbd.jpg`, `${A}/fig/4560c9c4ac666a9fcf0f4757bc4abb810bdc7aa4.jpg`, `${A}/fig/161c12ddcb65abb711202586c7f4f38c4d8a8f6c.jpg`],
    text: "For teams that need the live product to match the design. Outcome: tested web and mobile builds that ship the design the way it was meant.",
    tags: ["DESIGN-TRUE BUILDS", "WEB AND MOBILE", "TESTED RELEASES"],
    href: "services/engineering/",
  },
];

/** The landing page shows its own pictures per service (client feedback, 22 Dec): one row per service above. */
const LANDING_SHOTS: string[][] = [
  [`${A}/home/svc-glass.jpg`, `${A}/home/svc-mara-red.jpg`, `${A}/home/svc-grass.jpg`],
  [`${A}/home/svc-scope-hands.jpg`, `${A}/home/svc-clona-yellow.jpg`, `${A}/home/svc-soin-orange.jpg`],
  [`${A}/home/svc-statue.jpg`, `${A}/home/svc-mara-sofa.jpg`, `${A}/home/svc-soin-hands.jpg`],
  [`${A}/home/svc-suit.jpg`, `${A}/home/svc-bench.jpg`, `${A}/home/svc-grass.jpg`],
  [`${A}/home/svc-scopelap.jpg`, `${A}/home/svc-yellow.jpg`, `${A}/home/svc-tenset-gold.jpg`],
  [`${A}/home/svc-tabwood.jpg`, `${A}/home/svc-soin-orange.jpg`, `${A}/home/svc-mara-red.jpg`],
];

/** Crossfade the service image by stacking the incoming frame over the current one. */
export function createImageSwapper(frame: HTMLElement | null, shots: string[][] = SERVICES.map((s) => s.images)) {
  const base = frame?.querySelector<HTMLImageElement>("img");
  if (!frame || !base) return () => {};
  shots.forEach((images) =>
    images.forEach((src) => {
      new Image().src = src; // preload so switching never flashes
    }),
  );

  return (src: string) => {
    if (base.getAttribute("src") === src) return;
    const incoming = base.cloneNode() as HTMLImageElement;
    incoming.src = src;
    incoming.classList.add("service-image-incoming");
    frame.append(incoming);
    incoming.addEventListener(
      "animationend",
      () => {
        base.src = src;
        incoming.remove();
      },
      { once: true },
    );
  };
}

function setupServices(page: HTMLElement, signal: AbortSignal) {
  const section = page.querySelector<HTMLElement>(':scope > [data-name^="Services"]');
  if (!section) return;
  const numbers = [...section.querySelectorAll<HTMLElement>('[data-name="Numbers"] > *')];
  const names = [...section.querySelectorAll<HTMLElement>('[data-name="Service names"] > *')];
  const detail = section.querySelector<HTMLElement>('[data-name="Active service detail"]');
  const shots = page.dataset.page === "landing" ? LANDING_SHOTS : SERVICES.map((s) => s.images);
  const swapImage = createImageSwapper(
    section.querySelector<HTMLElement>('[data-name="Image · Product redesign"]'),
    shots,
  );
  let active = -1;
  let shot = 0;
  let pointerInList = false;
  // Copy and tags of the active row.
  const description = detail?.querySelector<HTMLElement>('[data-name="Description"]');
  const tagEls = [...(detail?.querySelectorAll<HTMLElement>('[data-name="Tag"] > p') ?? [])];
  reserveHeight(description, SERVICES.map((sv) => sv.text));

  const setActive = (index: number) => {
    if (index === active) return;
    active = index;
    shot = 0;
    [numbers, names].forEach((list) =>
      list.forEach((row, rowIndex) => row.classList.toggle("is-active", rowIndex === index)),
    );
    const service = SERVICES[index];
    if (!service) return;
    swapImage(shots[index][0]);
    if (description) description.textContent = service.text;
    tagEls.forEach((tag, i) => (tag.textContent = service.tags[i] ?? ""));
    if (detail) {
      detail.classList.remove("is-switching");
      void detail.offsetWidth; // restart the switch animation
      detail.classList.add("is-switching");
    }
  };

  section.classList.add("services-interactive");
  [numbers, names].forEach((list) =>
    list.forEach((row, index) => {
      row.addEventListener("pointerenter", () => setActive(index), { signal });
      row.addEventListener("click", () => setActive(index), { signal });
    }),
  );
  setActive(2); // "Product redesign" is the active row in the design.

  // While scrolling through the section, the row crossing the viewport's centre line
  // becomes active, so the image steps through every service. Hover takes priority.
  const list = section.querySelector<HTMLElement>('[data-name="Service names"]');
  list?.addEventListener("pointerenter", () => (pointerInList = true), { signal });
  list?.addEventListener("pointerleave", () => (pointerInList = false), { signal });
  let frame = 0;
  let inView = false;
  const followScroll = () => {
    frame = 0;
    if (pointerInList || !names.length) return;
    const centre = window.innerHeight / 2;
    const first = names[0].getBoundingClientRect();
    const last = names[names.length - 1].getBoundingClientRect();
    if (centre < first.top - 120 || centre > last.bottom + 120) return;
    let closest = 0;
    let distance = Infinity;
    names.forEach((row, index) => {
      const bounds = row.getBoundingClientRect();
      const rowDistance = Math.abs(bounds.top + bounds.height / 2 - centre);
      if (rowDistance < distance) {
        distance = rowDistance;
        closest = index;
      }
    });
    setActive(closest);
  };
  // The active service steps through its case study pictures while the section is on screen.
  const cycle = window.setInterval(() => {
    const service = SERVICES[active];
    if (!inView || !service || document.hidden) return;
    shot = (shot + 1) % shots[active].length;
    swapImage(shots[active][shot]);
  }, 2600);
  signal.addEventListener("abort", () => window.clearInterval(cycle));
  const viewObserver = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting));
  viewObserver.observe(section);
  signal.addEventListener("abort", () => viewObserver.disconnect());
  window.addEventListener(
    "scroll",
    () => {
      if (inView && !frame) frame = requestAnimationFrame(followScroll);
    },
    { passive: true, signal },
  );
}

/** Count stat numbers up from zero each time they scroll into view. */
function setupCounters(page: HTMLElement, signal: AbortSignal) {
  const targets: { node: Text; value: number; prefix: string; suffix: string; el: HTMLElement }[] =
    [];
  page
    .querySelectorAll<HTMLElement>(
      '[data-name="Proof points"] [data-name="Text"] > :is(p, h3):first-child, [data-name^="Stat /"] > :is(p, h2, h3):first-child',
    )
    .forEach((p) => {
      const holder = p.querySelector("span") ?? p;
      const node = [...holder.childNodes].find((child) => child.nodeType === Node.TEXT_NODE) as
        | Text
        | undefined;
      const match = node?.nodeValue?.match(/^(\D*)(\d+)(\D*)$/);
      if (!node || !match) return;
      targets.push({ node, value: Number(match[2]), prefix: match[1], suffix: match[3], el: p });
    });

  const running = new Map<HTMLElement, number>();
  const run = (target: (typeof targets)[number]) => {
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      target.node.nodeValue = `${target.prefix}${Math.round(target.value * eased)}${target.suffix}`;
      if (progress < 1) running.set(target.el, requestAnimationFrame(tick));
      else running.delete(target.el);
    };
    cancelAnimationFrame(running.get(target.el) ?? 0);
    running.set(target.el, requestAnimationFrame(tick));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const target = targets.find((item) => item.el === entry.target);
        if (!target) return;
        const stat = target.el.closest<HTMLElement>('[data-name="Stat"], [data-name^="Stat /"]');
        stat?.classList.toggle("is-counting", entry.isIntersecting);
        if (entry.isIntersecting) run(target);
      });
    },
    { threshold: 0.4 },
  );
  targets.forEach((target) => observer.observe(target.el));
  signal.addEventListener("abort", () => {
    observer.disconnect();
    running.forEach((id) => cancelAnimationFrame(id));
    targets.forEach((target) => {
      target.node.nodeValue = `${target.prefix}${target.value}${target.suffix}`;
    });
  });
}

function setupFilter(page: HTMLElement, signal: AbortSignal) {
  page.querySelectorAll<HTMLElement>('[data-name="Filter"]').forEach((filter) => {
    const options = [...filter.querySelectorAll<HTMLElement>(":scope > p")];
    filter.classList.add("has-selection");
    options[0]?.classList.add("is-selected");
    options.forEach((option) =>
      option.addEventListener(
        "click",
        () => options.forEach((other) => other.classList.toggle("is-selected", other === option)),
        { signal },
      ),
    );
  });
}

function setupChips(page: HTMLElement, signal: AbortSignal) {
  const groups = page.querySelectorAll<HTMLElement>(
    '[data-name="What do you need"], [data-name="How did you find us"]',
  );
  groups.forEach((group) => {
    const single = group.dataset.name === "How did you find us";
    const chips = [...group.querySelectorAll<HTMLElement>('[data-name^="Chip"]')];

    // Figma draws the selected chip without a stroke (8px padding) and the others with a
    // 1px stroke counted in the layout (9px), so each state keeps its own padding.
    const isOn = (c: HTMLElement) => c.className.includes("bg-black");
    const onPad = chips.find(isOn)?.style.padding;
    const offPad = chips.find((c) => !isOn(c))?.style.padding;
    const render = (chip: HTMLElement, on: boolean) => {
      chip.dataset.chip = on ? "on" : "off";
      const pad = on ? onPad : offPad;
      if (pad && chip.querySelector('[data-name^="Lucide /"]')) chip.style.padding = pad;
      const icon = chip.querySelector<HTMLElement>('[data-name^="Lucide /"]');
      if (icon) {
        icon.innerHTML = lucide(on ? "check" : "plus", 14, on ? "#fcfcfc" : "#171819", 2);
        icon.style.display = "flex";
      }
      const label = chip.querySelector("p");
      if (label?.firstChild) {
        label.firstChild.nodeValue = (label.textContent ?? "").replace(
          /^[✓+]\s*/,
          on ? "✓  " : "+  ",
        );
      }
    };

    chips.forEach((chip) => {
      chip.dataset.chip = chip.className.includes("bg-black") ? "on" : "off";
      chip.addEventListener(
        "click",
        () => {
          const on = chip.dataset.chip !== "on";
          if (single) chips.forEach((other) => other !== chip && render(other, false));
          render(chip, on);
        },
        { signal },
      );
    });
  });
}

function setupFaq(page: HTMLElement, signal: AbortSignal) {
  page.querySelectorAll<HTMLElement>('[data-name="Item / open"]').forEach((item) => {
    item.addEventListener("click", () => item.classList.toggle("is-collapsed"), { signal });
  });
}

/** Websites card: the "Add development" switch adds the +$1,500 build to the price. */
function setupPricingSwitch(page: HTMLElement, signal: AbortSignal) {
  const option = page.querySelector<HTMLElement>('[data-name="Add development"]');
  const card = option?.closest<HTMLElement>('[data-name="Card / Websites"]');
  const price = card?.querySelector<HTMLElement>('[data-name="Price"] > :first-child');
  const caption = card?.querySelector<HTMLElement>('[data-name="Price"] > :nth-child(2)');
  if (!option || !price || !caption) return;
  const base = { price: price.textContent ?? "", caption: caption.textContent ?? "" };
  const toggle = option.querySelector<HTMLElement>('[data-name^="Switch"]');
  option.setAttribute("role", "switch");
  option.setAttribute("aria-checked", "false");
  option.tabIndex = 0;

  const set = (on: boolean) => {
    option.setAttribute("aria-checked", String(on));
    toggle?.classList.toggle("is-on", on);
    price.textContent = on ? "$4,500" : base.price;
    caption.textContent = on ? "Landing page design and development" : base.caption;
    price.classList.remove("price-bump");
    void price.offsetWidth;
    price.classList.add("price-bump");
  };
  const flip = () => set(option.getAttribute("aria-checked") !== "true");
  option.addEventListener("click", flip, { signal });
  option.addEventListener(
    "keydown",
    (event) => {
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        flip();
      }
    },
    { signal },
  );
}

/**
 * How we work timeline: each step's stem rises and fades in, its dots light, then its
 * title, timing and chip appear, one step after another. Replays on every entry.
 */
function setupTimeline(page: HTMLElement, signal: AbortSignal) {
  const timeline = page.querySelector<HTMLElement>('[data-name="Timeline"]');
  if (!timeline) return;
  const children = [...timeline.children] as HTMLElement[];
  let step = -1;
  children.forEach((child) => {
    if (child.dataset.name === "Stem") step += 1;
    if (step < 0 || child.dataset.name === "Tick") return;
    child.dataset.step =
      child.dataset.name === "Stem" ? "stem" : child.tagName === "P" ? "text" : "mark";
    child.style.setProperty("--step", String(step));
  });
  timeline.classList.add("how-timeline");

  const observer = new IntersectionObserver(
    ([entry]) => timeline.classList.toggle("is-playing", entry.isIntersecting),
    { root: document, threshold: 0, rootMargin: "0px 0px -20% 0px" },
  );
  observer.observe(timeline);
  signal.addEventListener("abort", () => observer.disconnect());
}

/** Award tiles slide in, staggered, each time they enter the view; they reset when they leave. */
function setupAwardTiles(page: HTMLElement, signal: AbortSignal) {
  const groups = page.querySelectorAll<HTMLElement>(".award-stagger");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("tiles-in", entry.isIntersecting);
        entry.target.classList.toggle("tiles-out", !entry.isIntersecting);
      });
    },
    { root: document, threshold: 0, rootMargin: "0px 0px -20% 0px" },
  );
  groups.forEach((group) => observer.observe(group));
  signal.addEventListener("abort", () => {
    observer.disconnect();
    groups.forEach((group) => group.classList.remove("tiles-in", "tiles-out"));
  });
}

/** Skarlo-style card stack: the next card grows in from 86% and covers the pinned one. */
function setupPillCycle(page: HTMLElement, signal: AbortSignal) {
  const imgs = Array.from(page.querySelectorAll<HTMLImageElement>(".pill-flip .pill-img"));
  if (imgs.length < 2) return;
  let i = 0;
  const id = window.setInterval(() => {
    imgs[i].classList.remove("is-on");
    i = (i + 1) % imgs.length;
    imgs[i].classList.add("is-on");
  }, 700);
  signal.addEventListener("abort", () => window.clearInterval(id));
}

function setupCaseStack(page: HTMLElement, signal: AbortSignal) {
  const stack = page.querySelector<HTMLElement>(".case-stack");
  if (!stack || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const slots = [...stack.querySelectorAll<HTMLElement>(".stack-slot")];
  const cards = slots.map((slot) => slot.querySelector<HTMLElement>(".stack-card")!);
  let stickTop = 140;
  let frame = 0;
  const measure = () => {
    stickTop = parseFloat(getComputedStyle(slots[0]).top) || 0;
  };
  const update = () => {
    frame = 0;
    const vh = window.innerHeight;
    const arrived = slots.map((slot) => {
      const top = slot.getBoundingClientRect().top;
      return Math.min(1, Math.max(0, (vh - top) / Math.max(1, vh - stickTop)));
    });
    cards.forEach((card, i) => {
      const enter = i === 0 ? 1 : arrived[i];
      const covered = arrived[i + 1] ?? 0;
      const buried = arrived[i + 2] ?? 0;
      const scale = (0.86 + 0.14 * enter) * (1 - 0.06 * covered);
      card.style.transform = `translate3d(0, ${(-24 * covered).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      card.style.setProperty("--dim", Math.min(1, 0.5 * covered + 0.5 * buried).toFixed(3));
    });
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  measure();
  update();
  window.addEventListener("scroll", request, { passive: true, signal });
  window.addEventListener("resize", () => { measure(); request(); }, { signal });
  signal.addEventListener("abort", () => {
    cancelAnimationFrame(frame);
    cards.forEach((card) => { card.style.transform = ""; card.style.removeProperty("--dim"); });
  });
}

export function setupInteractions(page: HTMLElement) {
  const onPointerDown = (event: PointerEvent) => {
    const button = (event.target as HTMLElement).closest<HTMLElement>(BUTTON_SELECTOR);
    if (button && page.contains(button)) spawnRipple(button, event);
  };

  const onClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    if (target.closest("input, textarea, a[href], [data-href]")) return;
    const control = target.closest<HTMLElement>(`${BUTTON_SELECTOR}, ${LINK_SELECTOR}`);
    if (control && page.contains(control)) scrollToSection(page, control.textContent ?? "");
  };

  const controller = new AbortController();
  const { signal } = controller;
  page.addEventListener("pointerdown", onPointerDown, { signal });
  page.addEventListener("click", onClick, { signal });
  releaseHoverClipping(page);
  setupServices(page, signal);
  setupFilter(page, signal);
  setupChips(page, signal);
  setupFaq(page, signal);
  setupCounters(page, signal);
  setupPricingSwitch(page, signal);
  setupTimeline(page, signal);
  setupAwardTiles(page, signal);
  setupCaseStack(page, signal);
  setupPillCycle(page, signal);

  return () => controller.abort();
}
