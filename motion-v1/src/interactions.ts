import { lucide } from "./icons";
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
  section?.scrollIntoView({ behavior: "smooth", block: "start" });
  return Boolean(section);
}

// Service rows in design order: Websites, Application, Product redesign,
// Founder Videos, Branding, Animation Videos (imagery from the Haptic reference page).
const A = `${import.meta.env.BASE_URL}assets`;
const SERVICE_IMAGES: string[] = [
  `${A}/services/websites.jpg`,
  `${A}/services/application.jpg`,
  `${A}/46734.png`,
  `${A}/services/founder-videos.jpg`,
  `${A}/services/branding.jpg`,
  `${A}/services/animation-videos.jpg`,
];

/** Crossfade the service image by stacking the incoming frame over the current one. */
function createImageSwapper(frame: HTMLElement | null) {
  const base = frame?.querySelector<HTMLImageElement>("img");
  if (!frame || !base) return () => {};
  // The active row's picture is the one in the Figma design.
  SERVICE_IMAGES[2] = base.getAttribute("src") ?? SERVICE_IMAGES[2];
  SERVICE_IMAGES.forEach((src) => {
    new Image().src = src; // preload so switching never flashes
  });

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
  const swapImage = createImageSwapper(
    section.querySelector<HTMLElement>('[data-name="Image · Product redesign"]'),
  );
  let active = -1;
  let pointerInList = false;

  const setActive = (index: number) => {
    if (index === active) return;
    active = index;
    [numbers, names].forEach((list) =>
      list.forEach((row, rowIndex) => row.classList.toggle("is-active", rowIndex === index)),
    );
    swapImage(SERVICE_IMAGES[index]);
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
  const price = card?.querySelector<HTMLElement>('[data-name="Price"] > p:first-child');
  const caption = card?.querySelector<HTMLElement>('[data-name="Price"] > p:nth-child(2)');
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
