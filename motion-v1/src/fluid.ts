/*
 * Tablet and phone layouts for every page except the landing page (which has its own rules in responsive.css).
 *
 * The pages are Figma exports with inline styles for a 1440 artboard. adaptPage() runs once, after the page is
 * prepared at that size: it reads the desktop layout and tags what it finds (rows, cards, pictures, hand-placed
 * sections). fluid.css then lays the tagged pieces out below 1200px. Above that the tags change nothing: the
 * wrappers added here are display: contents.
 */
type El = HTMLElement;
const all = (el: El, sel: string) => [...el.querySelectorAll<El>(sel)];
const kidsOf = (el: El) => [...el.children].filter((c): c is El => c instanceof HTMLElement);
const nameOf = (el: El) => el.dataset.name ?? "";
const px = (v: string) => parseFloat(v) || 0;
const isPlaced = (el: El) => el.style.position === "absolute";
const TEXT = "p, h1, h2, h3, h4, h5";
const isText = (el: El) => el.matches(TEXT);
const hasText = (el: El) => isText(el) || !!el.querySelector(TEXT);
const x = (el: El) => px(el.style.left);
const y = (el: El) => px(el.style.top);
const midY = (el: El) => y(el) + el.offsetHeight / 2;

/** Hand-placed pieces become a normal column in reading order. */
function flow(box: El, items = kidsOf(box).filter((k) => !k.classList.contains("fl-hide"))) {
  box.classList.add("fl-placed");
  [...items].sort((a, b) => (Math.abs(y(a) - y(b)) < 12 ? x(a) - x(b) : y(a) - y(b))).forEach((i) => {
    i.classList.add("fl-item");
    box.append(i);
  });
}
const hide = (els: (El | null | undefined)[]) => els.forEach((e) => e?.classList.add("fl-hide"));

/** Wraps loose, hand-placed pieces into cells of a grid. */
function cells(box: El, groups: El[][], cls: string) {
  const grid = document.createElement("div");
  grid.className = `fl-cells ${cls}`;
  groups.filter((g) => g.length).forEach((g) => {
    const cell = document.createElement("div");
    cell.className = "fl-cell";
    g.forEach((e) => e.classList.add("fl-item"));
    cell.append(...g);
    grid.append(cell);
  });
  box.append(grid);
  return grid;
}
const byY = (a: El, b: El) => y(a) - y(b);

/** Sections whose pieces are placed by hand in Figma, by kind. */
function placedSection(s: El) {
  const name = nameOf(s);
  const kids = kidsOf(s);
  const find = (re: RegExp) => kids.filter((k) => re.test(nameOf(k)));

  if (/^Hero 01/.test(name)) {
    hide(find(/^Nav/));
    find(/^Art/).forEach((a) => a.classList.add("fl-backdrop"));
    find(/^Frame/).forEach((f) => f.classList.add("fl-item", "fl-center"));
    s.classList.add("fl-placed");
  } else if (/hero 03/.test(name)) {
    hide(find(/^Nav/));
    const word = find(/^Giant word/)[0];
    const image = find(/^Image/)[0];
    const specs = kids.filter((k) => isText(k) && x(k) > 900).sort(byY);
    const label = kids.filter((k) => isText(k) && k !== word && !specs.includes(k));
    if (word) word.style.setProperty("--fit", (px(word.style.fontSize) / Math.max(1, word.offsetWidth)).toFixed(4));
    word?.classList.add("fl-word");
    s.classList.add("fl-placed");
    [word, ...label].forEach((e) => e && (e.classList.add("fl-item"), s.append(e)));
    const pairs: El[][] = [];
    for (let i = 0; i < specs.length; i += 2) pairs.push(specs.slice(i, i + 2));
    cells(s, pairs, "fl-two");
    if (image) image.classList.add("fl-item"), s.append(image);
  } else if (/^Problem/.test(name)) {
    const cards = find(/^Card/);
    hide(find(/^(Dashed|Paper plane)/));
    flow(s, kids.filter((k) => !cards.includes(k) && !k.classList.contains("fl-hide")));
    cells(s, cards.map((c) => [c]), "fl-pair");
    cards.forEach((c) => (c.classList.add("fl-card"), flow(c)));
  } else if (/^Comparison/.test(name)) {
    const cards = find(/^Card/);
    flow(s, kids.filter((k) => !cards.includes(k)));
    cells(s, cards.map((c) => [c]), "fl-pair");
    cards.forEach((c) => {
      const inner = kidsOf(c);
      const shape = inner.find((k) => nameOf(k) === "Shape");
      c.style.setProperty("--card", shape?.querySelector("path")?.getAttribute("fill") ?? "#171819");
      hide([shape, inner.find((k) => nameOf(k) === "Watermark")]);
      c.classList.add("fl-card", "fl-compare");
      flow(c);
    });
  } else if (/^Included|^02 Impact/.test(name)) {
    hide(find(/^Line texture/));
    flow(s);
    const box = find(/^Deliverables/)[0];
    if (box) {
      const inner = kidsOf(box);
      hide(inner.filter((k) => nameOf(k) === "Rectangle"));
      const texts = inner.filter(isText).sort((a, b) => x(a) - x(b));
      box.classList.add("fl-placed", "fl-item", "fl-box");
      cells(box, texts.map((t) => [...inner.filter((k) => /^Icon/.test(nameOf(k)) && Math.abs(x(k) - x(t)) < 40), t]), "fl-ruled");
    }
  } else if (/^Use cases|^07 Approach/.test(name)) {
    hide(find(/^Chrome wave/));
    const cards = find(/^Use case/);
    flow(s, kids.filter((k) => !cards.includes(k) && !/^Chrome/.test(nameOf(k))));
    cells(s, cards.map((c) => [c]), "fl-list");
    cards.forEach((c) => {
      c.classList.add("fl-fold");
      if (!c.classList.contains("use-case") && kidsOf(c).some((k) => nameOf(k) === "Link")) c.classList.add("is-open");
      kidsOf(c).forEach((k) => {
        k.classList.add("fl-item");
        if (k.style.transform) k.classList.add("fl-fold-label");
      });
    });
  } else if (/^Approach 01/.test(name)) {
    const steps = kids.filter((k) => isText(k) && px(k.style.fontSize) >= 60).sort(byY);
    const detail = find(/^Active step/)[0];
    const header = find(/^Header/)[0];
    hide([...find(/^Rule/), ...find(/^Active bar/)]);
    const loose = kids.filter((k) => isText(k));
    s.classList.add("fl-placed");
    if (header) header.classList.add("fl-item");
    cells(s, steps.map((w) => loose.filter((k) => midY(k) > y(w) - 10 && midY(k) < y(w) + 118).sort((a, b) => x(a) - x(b))), "fl-list fl-steps");
    if (detail) detail.classList.add("fl-item"), s.append(detail);
  } else if (/^Technology|expertise/.test(name)) {
    const rules = find(/^Rule/).sort((a, b) => x(a) - x(b));
    const top = Math.min(...rules.map(y)) - 180;
    const head = kids.filter((k) => y(k) < top);
    const rest = kids.filter((k) => y(k) >= top && !rules.includes(k));
    // A long title ran past its column on desktop too: all four take the size that fits.
    const titles = rest.filter((k) => isText(k) && px(k.style.fontSize) >= 30);
    const fit = Math.min(1, ...titles.map((t) => 267 / Math.max(1, t.offsetWidth)));
    if (fit < 1) titles.forEach((t) => (t.style.fontSize = `${Math.max(24, Math.floor(px(t.style.fontSize) * fit))}px`));
    hide(rules);
    flow(s, head);
    cells(s, rules.map((r) => rest.filter((k) => x(k) >= x(r) - 10 && x(k) < x(r) + r.offsetWidth).sort(byY)), "fl-pair fl-topline");
  } else if (/services · flow/.test(name)) {
    const labels = kids.filter((k) => isText(k) && x(k) > 900 && y(k) > 300).sort(byY);
    const texts = kids.filter((k) => isText(k) && x(k) > 200 && x(k) < 500 && y(k) > 300).sort(byY);
    hide(find(/^(Source|Accent|Divider|Flow|Target)/));
    const button = find(/^Button/);
    flow(s, kids.filter((k) => !labels.includes(k) && !texts.includes(k) && !button.includes(k) && !k.classList.contains("fl-hide")));
    const n = texts.length / 2;
    const per = Math.ceil(labels.length / n);
    cells(s, Array.from({ length: n }, (_, i) => [...texts.slice(i * 2, i * 2 + 2), ...labels.slice(i * per, (i + 1) * per)]), "fl-list fl-branch");
    button.forEach((b) => (b.classList.add("fl-item"), s.append(b)));
  } else return false;
  return true;
}

/** The climbing timeline becomes a list along a line. */
function timeline(box: El) {
  const kids = kidsOf(box);
  const chips = kids.filter((k) => /^Chip/.test(nameOf(k))).sort((a, b) => x(a) - x(b));
  const mid = (k: El) => x(k) + k.offsetWidth / 2;
  hide(kids.filter((k) => !isText(k) && !chips.includes(k)));
  box.classList.add("fl-placed", "fl-item");
  cells(box, chips.map((c) => [c, ...kids.filter((k) => isText(k) && Math.abs(mid(k) - mid(c)) < 60).sort(byY)]), "fl-list fl-timeline");
}

/** Award pictures: each picture, caption and year becomes one tile. */
function awardTiles(box: El) {
  const kids = kidsOf(box);
  const images = kids.filter((k) => !isText(k)).sort((a, b) => x(a) - x(b));
  box.classList.add("fl-placed");
  images.forEach((i) => i.classList.add("fl-img"));
  images.forEach((i) => i.style.setProperty("--ar", `${i.offsetWidth} / ${i.offsetHeight}`));
  cells(box, images.map((i) => [i, ...kids.filter((k) => isText(k) && Math.abs(x(k) - x(i)) < 20).sort(byY)]), "fl-quarter");
}

/** Services overview: five numbered stages and the detail of the active one. */
function milestones(box: El) {
  const kids = kidsOf(box);
  hide(kids.filter((k) => /^Radiating/.test(nameOf(k))));
  const detail = kids.filter((k) => /^Detail/.test(nameOf(k)));
  const stages = kids.filter((k) => hasText(k) && !detail.includes(k));
  box.classList.add("fl-placed", "fl-stages");
  cells(box, stages.map((k) => [k]), "fl-two fl-tight");
  detail.forEach((d) => (d.classList.add("fl-item"), box.append(d)));
}

/** Results table: label and cell rows pair up again when four columns become two or one. */
function resultsTable(table: El) {
  table.classList.add("fl-table");
  kidsOf(table).forEach((row, r) =>
    kidsOf(row).forEach((c, i) => {
      const block = Math.floor(r / 2) * 100;
      c.style.setProperty("--two", String(block + Math.floor(i / 2) * 2 + (r % 2)));
      c.style.setProperty("--one", String(block + i * 2 + (r % 2)));
    }),
  );
}

/** Case study artwork: everything under a feature header that has a drawn size, text inside it included. */
function caseArt(page: El, art: El[]) {
  const visit = (el: El) => {
    if (isText(el) || el.matches(".fig-glare")) return;
    const drawn = px(el.style.height) >= 200;
    if (!drawn) {
      if (el.style.display === "flex" && !el.style.background) kidsOf(el).forEach(visit);
      return;
    }
    if (!kidsOf(el).some((k) => !k.matches(".fig-glare"))) {
      el.classList.add("fl-img");
      el.style.setProperty("--ar", `${el.offsetWidth} / ${el.offsetHeight}`);
      scaleBackdrop(el);
    } else markArt(el, art);
  };
  all(page, ':scope > [data-name^="Feature"], :scope > [data-name="Meta + cover"]').forEach((s) =>
    kidsOf(s).filter((k) => !/^(Header|Meta|Pain points)$/.test(nameOf(k))).forEach(visit),
  );
}
function markArt(el: El, art: El[]) {
  el.classList.add("fl-art");
  el.dataset.dw = String(el.offsetWidth);
  el.dataset.dh = String(el.offsetHeight);
  art.push(el);
}

/** Pictures keep their proportions; pictures built from layers are scaled as one piece. */
function pictures(page: El, art: El[]) {
  all(page, "div.f").forEach((el) => {
    if (el.closest("[data-own], .fl-art, .fl-img, .fl-hide, .fl-backdrop, .fl-stages, .marquee, .site-nav, [data-name='Nav']") || hasText(el)) return;
    const w = el.offsetWidth, h = el.offsetHeight;
    if (w < 150 || h < 110 || (nameOf(el) === "Photo" && el.closest(".sub-hero"))) return;
    const layered = kidsOf(el).some((k) => isPlaced(k) && !k.matches(".fig-glare") && k.offsetWidth > 0);
    const picture = /url\(/.test(el.style.cssText) || !!el.dataset.bg;
    if (isPlaced(el) && !el.classList.contains("fl-item")) return; // a layer or a backdrop
    if (layered) {
      markArt(el, art);
    } else if (picture) {
      el.classList.add("fl-img");
      el.style.setProperty("--ar", `${w} / ${h}`);
      scaleBackdrop(el);
    }
  });
}

/** A crop drawn in pixels becomes the same crop in percent, so it grows and shrinks with its box. */
function scaleBackdrop(el: El) {
  const size = /^([\d.]+)px ([\d.]+)px$/.exec(el.style.backgroundSize);
  if (!size) return;
  const [bw, bh] = [Number(size[1]), Number(size[2])];
  const [w, h] = [el.offsetWidth, el.offsetHeight];
  const [x, y] = [px(el.style.backgroundPositionX), px(el.style.backgroundPositionY)];
  const at = (offset: number, room: number) => (Math.abs(room) < 0.5 ? "50%" : `${(offset / room) * 100}%`);
  el.style.backgroundSize = `${(bw / w) * 100}% ${(bh / h) * 100}%`;
  el.style.backgroundPosition = `${at(x, w - bw)} ${at(y, h - bh)}`;
}

/** Rows: how they fold depends on what they hold. */
function rows(page: El) {
  all(page, "div.f").forEach((el) => {
    if (el.style.display !== "flex" || /column/.test(el.style.flexDirection)) return;
    if (el.closest("[data-own], .fl-art, .fl-img, .fl-hide, .fl-table, .fl-fold, .marquee, .site-nav, .faq-item, [data-name='Nav'], [data-name^='Footer V10'], [data-name^='13 Footer'], [data-name^='08 Footer'], [data-name='Email form'], [data-name='Form card'], .fl-scroll, [data-name='Other services'] > [data-name='Body']")) return;
    const kids = kidsOf(el).filter((k) => !isPlaced(k) && !k.matches(".fig-glare") && k.offsetWidth > 0);
    if (kids.length < 2) return;
    if (kids.every((k) => k.matches(".fl-art"))) return void el.classList.add("fl-artrow");
    const name = nameOf(el);
    if (/^Logo row|^Tags|^Controls|^Legend|^Chips/.test(name)) return void el.classList.add("fl-wrap");
    if (/^Case row/.test(name)) return void el.classList.add("fl-caserow");
    if (name === "Cards") return void el.classList.add("fl-scroll");
    if (el.offsetWidth < 440) return;
    const wide = kids.filter((k) => k.offsetWidth >= 140);
    const button = kids.some((k) => /^(Button|Arrows)/.test(nameOf(k)));
    const small = kids.some((k) => k.offsetWidth < 80 && !isText(k));
    if (button) el.classList.add("fl-head");
    else if (kids.length === 2 && !small) el.classList.add("fl-split");
    else if (kids.length >= 3 && wide.length === kids.length) {
      const first = kids[0].querySelector<El>(TEXT);
      const number = first && /Doto/.test(first.style.fontFamily) && !kids[0].style.background;
      el.classList.add(number ? "fl-numbers" : "fl-cards");
      el.style.setProperty("--n", String(Math.min(kids.length, 4)));
    } else if (kids.length >= 3) el.classList.add("fl-wrap");
    else el.classList.add("fl-keep");
  });
  // A card that is itself a row (thumbnail + text) stacks as soon as cards sit two to a row.
  // So does a row that holds drawn artwork or its own row of three: half a tablet is too narrow for either.
  all(page, ".fl-split").forEach((c) => c.querySelector(":scope > .fl-art, .fl-cards[style*='--n: 3']") && c.classList.add("fl-stack"));
  all(page, ".fl-cards > .fl-split, .fl-split > .fl-split").forEach((c) => c.style.borderRadius && c.classList.add("fl-stack"));
}

/** Large type steps down with the screen. */
function type(page: El) {
  // "scale-ups" must not break at its hyphen.
  const walk = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const text = walk.currentNode as Text;
    if (/scale-ups/i.test(text.data)) text.data = text.data.replace(/(scale-)(ups)/gi, "$1\u2060$2");
  }
  all(page, `${TEXT}, h1 span, h2 span, h3 span, p span`).forEach((t) => {
    const size = px(t.style.fontSize);
    if (size < 28 || t.closest(".fl-art, .fl-hide, .fl-word, .site-nav, [data-name='Wordmark']")) return;
    const phone = size >= 60 ? 42 + (size - 64) * 0.12 : 20 + (size - 20) * 0.55;
    const tablet = size >= 60 ? 54 + (size - 64) * 0.4 : size;
    t.classList.add("fl-type");
    t.style.setProperty("--fp", `${phone.toFixed(1)}px`);
    t.style.setProperty("--ft", `${tablet.toFixed(1)}px`);
  });
}

/** Scales layered pictures to the space their row or column gives them. */
function fitArt(art: El[]) {
  const compact = window.matchMedia("(max-width: 1199px)").matches;
  art.forEach((el) => {
    const parent = el.parentElement;
    if (!parent) return;
    if (!compact) return void (el.style.zoom = "");
    const cs = getComputedStyle(parent);
    const room = parent.clientWidth - px(cs.paddingLeft) - px(cs.paddingRight);
    const dw = Number(el.dataset.dw);
    let share = room;
    if (cs.display.includes("flex") && cs.flexDirection === "row") {
      const mates = kidsOf(parent).filter((k) => k.matches(".fl-art"));
      const total = mates.reduce((n, k) => n + (Number(k.dataset.dw) || dw), 0);
      share = ((room - px(cs.columnGap) * (mates.length - 1)) * dw) / total;
    }
    el.style.zoom = Math.min(1.8, share / dw).toFixed(4);
  });
}

export function adaptPage(page: El) {
  const sections = kidsOf(page).filter((s) => nameOf(s));
  sections.forEach((s) => {
    s.classList.add("fl-section");
    if (!placedSection(s)) {
      all(s, '[data-name="Timeline"]').forEach(timeline);
      if (/Awards/.test(nameOf(s))) all(s, '[data-name^="Card"]').slice(0, 1).forEach(awardTiles);
      if (/engagements/.test(nameOf(s))) all(s, '[data-name="Panel"]').forEach(milestones);
      if (/ledger/.test(nameOf(s))) all(s, '[data-name="Table"]').forEach(resultsTable);
    }
  });
  // Heroes that run edge to edge carry the side margin on inner rows instead.
  sections.forEach((s) => {
    if (px(s.style.paddingLeft) >= 100) return;
    const inner = all(s, "div.f").filter((d) => px(d.style.paddingLeft) >= 100 && nameOf(d) !== "Nav");
    if (!inner.length) return;
    if (s.matches(".sub-hero") && !inner.some((d) => /^(Copy|Headline block)$/.test(nameOf(d)))) return;
    s.classList.add("fl-bleed");
    inner.forEach((d) => d.classList.add("fl-gutter"));
  });
  const art: El[] = [];
  caseArt(page, art);
  pictures(page, art);
  rows(page);
  type(page);
  // Testimonial rows are wider than any screen: the arrows move them one card.
  all(page, ".fl-scroll").forEach((row) => {
    const s = row.closest<El>(".fl-section");
    const step = (d: number) => row.scrollBy({ left: d * ((kidsOf(row)[0]?.getBoundingClientRect().width ?? 320) + 16), behavior: "smooth" });
    s?.querySelector('[data-name="Previous"]')?.addEventListener("click", () => step(-1));
    s?.querySelector('[data-name="Next"]')?.addEventListener("click", () => step(1));
  });
  page.classList.add("fluid");
  const fit = () => fitArt(art);
  fit();
  new ResizeObserver(fit).observe(page);
}
