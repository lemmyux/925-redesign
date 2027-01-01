// The blog: the listing page (search, filters, pages) and the article page.
// The layouts are Figma exports (blog.html, blog-<slug>.html); blog-posts.json holds the live
// blog's articles, newest first, as [MMDD, title, slug]. article.ts puts each one in the article page.
import POSTS_JSON from "./blog-posts.json";
import { fillArticle, loadArticle, type Card } from "./article";
import { smoothTo } from "./scroll";

const BASE = import.meta.env.BASE_URL;
const YEAR = 2026;
const PER_PAGE = 6;

const q = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => root.querySelector<T>(sel);
const qa = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => [...root.querySelectorAll<T>(sel)];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// The live blog has no categories, so both filters are read from the titles.
const INDUSTRIES: Record<string, RegExp> = {
  AI: /\bAI\b|\bLLM|agentic|copilot|chatbot|GPT|human-in-the-loop|claude|vibe coding|\bMCP\b|prompt/i,
  SaaS: /SaaS|B2B/i,
  Fintech: /fintech|bank|payment|financ|trading|wallet/i,
  Web3: /web3|crypto|\bdefi\b|blockchain|\bNFT|\bdapp/i,
  Healthtech: /health|medical|patient|clinic/i,
};
const TOPICS: Record<string, RegExp> = {
  Pricing: /pric|cost|budget|\brates\b|retainer/i,
  Agencies: /agenc|studios?\b|alternatives|\bfirms?\b|hire|hiring|freelanc/i,
  "AI UX": /\bAI\b|\bLLM|agentic|copilot|chatbot|human-in-the-loop/i,
  "Web design": /website|landing page|web design|homepage|framer|webflow/i,
  Branding: /brand|logo/i,
};

type Post = { title: string; slug: string; date: string; month: string; industries: string[]; topics: string[]; order: number };
const matches = (title: string, map: Record<string, RegExp>) => Object.keys(map).filter((k) => map[k].test(title));
const POSTS: Post[] = (POSTS_JSON as [string, string, string][]).map(([md, title, slug], order) => {
  const month = MONTHS[Number(md.slice(0, 2)) - 1];
  const topics = matches(title, TOPICS);
  return { title, slug, order, month: `${month} ${YEAR}`, date: `${Number(md.slice(2))} ${month.slice(0, 3)} ${YEAR}`, industries: matches(title, INDUSTRIES), topics: topics.length ? topics : ["Guides"] };
});

// Pictures: the ones chosen in Figma for their articles; the others take turns.
const fig = (hash: string) => `${BASE}assets/fig/${hash}.jpg`;
const home = (name: string) => `${BASE}assets/home/${name}.jpg`;
const DESIGNED: Record<string, { cover: string; text: string }> = {
  "best-boutique-design-studios": { cover: fig("36eb4d427c7378a0c8e47da9eddc30429515ca8e"), text: "What small, senior studios charge and who each one suits." },
  "superside-alternatives-dedicated-design-2026": { cover: fig("9c171b5eb9fdbcad3e425afe50f85c92b387832c"), text: "Compare the options by the kind of work you need done." },
  "agentic-ux-design-studios": { cover: fig("4f3154543c208684afb1c52720dfca4665f7dfde"), text: "Studios that design products where AI does the work." },
  "llm-product-design-studios-2026": { cover: fig("dd5822d8b4052c09b8b57818f3584d20102d5ffc"), text: "Who to call when your product is built on a language model." },
  "website-design-vs-development": { cover: fig("57111049831c8590c0887b1bacf4931bc745cbd5"), text: "Where design ends, where the build starts, and what you need." },
};
const COVERS = [
  ...["svc-mara-red", "svc-grass", "svc-scope-hands", "svc-tenset-gold", "svc-bench", "svc-clona-yellow", "svc-mara-sofa", "svc-glass", "svc-tabwood", "svc-soin-orange", "svc-statue"].map(home),
  fig("b3f7666f1d998d7a7220c3e2d854f814d014b66a"),
  fig("9c171b5eb9fdbcad3e425afe50f85c92b387832c"),
  fig("4f3154543c208684afb1c52720dfca4665f7dfde"),
  home("svc-soin-hands"),
  fig("dd5822d8b4052c09b8b57818f3584d20102d5ffc"),
];
/** One picture per article, with no repeat inside the page being shown. */
function coversFor(posts: Post[]) {
  const used = new Set(posts.map((p) => DESIGNED[p.slug]?.cover).filter(Boolean));
  return posts.map((p) => {
    if (DESIGNED[p.slug]) return DESIGNED[p.slug].cover;
    let i = p.order % COVERS.length;
    while (used.has(COVERS[i])) i = (i + 1) % COVERS.length;
    used.add(COVERS[i]);
    return COVERS[i];
  });
}

export const postUrl = (slug: string) => `${BASE}blog/${slug}/`;

/** The article keeps the picture its card had in the list. */
const coverKey = (slug: string) => `bl-cover:${slug}`;
const savedCover = (slug: string) => {
  try {
    const url = sessionStorage.getItem(coverKey(slug)) ?? "";
    return [...COVERS, ...Object.values(DESIGNED).map((d) => d.cover)].includes(url) ? url : "";
  } catch {
    return "";
  }
};
const saveCover = (slug: string, cover: string) => {
  try {
    sessionStorage.setItem(coverKey(slug), cover);
  } catch {
    // Private windows may refuse storage: the article then uses its usual picture.
  }
};

/** Builds the page of any article from the designed one. Null when there is no such article. */
export async function articlePage(slug: string, template: () => Promise<string>) {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return null;
  const [raw, data] = await Promise.all([template(), loadArticle(slug)]);
  const shared = (p: Post) => p.topics.filter((t) => post.topics.includes(t)).length * 2 + p.industries.filter((t) => post.industries.includes(t)).length;
  const more = POSTS.filter((p) => p !== post)
    .sort((a, b) => shared(b) - shared(a) || Math.abs(a.order - post.order) - Math.abs(b.order - post.order))
    .slice(0, 2);
  const covers = coversFor([post, ...more]);
  const cards: Card[] = [post, ...more].map((p, i) => ({ title: p.title, slug: p.slug, date: p.date, cover: covers[i] }));
  cards[0].cover = savedCover(slug) || cards[0].cover;
  document.title = `${post.title} | 925 Studios`;
  return fillArticle(raw, cards[0], data, cards.slice(1));
}

function pressable(el: HTMLElement, label: string | null, run: () => void) {
  el.setAttribute("role", "button");
  el.tabIndex = 0;
  if (label) el.setAttribute("aria-label", label);
  el.classList.add("bl-press");
  el.addEventListener("click", run);
  el.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    run();
  });
}
/** The whole card is clickable; the title is the real link. */
function cardLink(card: HTMLElement, title: HTMLElement, slug: string) {
  const a = document.createElement("a");
  a.href = postUrl(slug);
  a.className = "bl-title";
  a.textContent = title.textContent;
  title.replaceChildren(a);
  card.dataset.href = postUrl(slug);
  card.classList.add("bl-card");
}
/** These pieces have their own small-screen rules in blog.css, so fluid.ts leaves them alone. */
const own = (root: ParentNode, sel: string) => qa(root, sel).forEach((el) => (el.dataset.own = ""));

type State = { q: string; industry: string; topic: string; month: string; page: number };

function listing(page: HTMLElement) {
  const s = q(page, ':scope > [data-name^="02 Find an article"]');
  const featured = q(page, '[data-name="Featured article"]');
  if (!s) return;
  if (featured) {
    featured.dataset.href = postUrl(POSTS[0].slug);
    featured.classList.add("bl-card");
  }
  s.classList.add("bl-find");
  own(s, '[data-name="Search bar"], [data-name="Filters"], [data-name="Results line"], [data-name="Article grid"], [data-name="Pagination"]');

  const params = new URLSearchParams(location.search);
  const known = (key: string, list: string[]) => (list.includes(params.get(key) ?? "") ? params.get(key)! : "");
  const months = [...new Set(POSTS.map((p) => p.month))];
  const topics = [...Object.keys(TOPICS), "Guides"];
  const state: State = {
    q: params.get("q") ?? "",
    industry: known("industry", Object.keys(INDUSTRIES)),
    topic: known("topic", topics),
    month: known("month", months),
    page: Math.max(1, Math.floor(Number(params.get("page"))) || 1),
  };

  const find = (skip?: keyof State) => {
    const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    return POSTS.filter(
      (p) =>
        (skip === "industry" || !state.industry || p.industries.includes(state.industry)) &&
        (skip === "topic" || !state.topic || p.topics.includes(state.topic)) &&
        (skip === "month" || !state.month || p.month === state.month) &&
        words.every((w) => `${p.title} ${p.topics.join(" ")} ${p.industries.join(" ")}`.toLowerCase().includes(w)),
    );
  };
  const update = (change: Partial<State>, toTop = false) => {
    Object.assign(state, { page: 1 }, change);
    render();
    if (toTop) smoothTo(results, -110);
  };

  // Search
  const bar = q(s, '[data-name="Search bar"]')!;
  const hint = q(bar, ":scope > p")!;
  const input = document.createElement("input");
  input.type = "search";
  input.className = "bl-input";
  input.placeholder = hint.textContent ?? "";
  input.setAttribute("aria-label", "Search articles");
  input.value = state.q;
  hint.replaceWith(input);
  input.addEventListener("input", () => update({ q: input.value.trim() }));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") smoothTo(results, -110);
    if (e.key === "Escape") update({ q: (input.value = "") });
  });
  pressable(q(bar, '[data-name^="Button"]')!, null, () => smoothTo(results, -110));

  // Industry pills: the exported "All" and "AI" pills are the on and off looks.
  const pills = qa(s, '[data-name="Industry"] > *');
  const looks = (el: HTMLElement) => [el, ...qa(el, "p")].map((n) => n.style.cssText);
  const dress = (el: HTMLElement, look: string[]) => [el, ...qa(el, "p")].forEach((n, i) => (n.style.cssText = look[i]));
  const [pillOn, pillOff] = [looks(pills[0]), looks(pills[1])];
  const pillValue = (el: HTMLElement) => (el.dataset.name ?? "").replace("Industry · ", "").replace(/^All$/, "");
  pills.forEach((el) => pressable(el, null, () => update({ industry: pillValue(el) })));

  // Topic and date menus, both built from the menu drawn in Figma.
  const tpl = q<HTMLTemplateElement>(s, 'template[data-name="Date menu"]')!.content.firstElementChild as HTMLElement;
  const options = qa(tpl, '[data-name^="Option"]');
  const [optOn, optOff] = [looks(options[0]), looks(options[1])];
  const menus = ([["topic", "All topics", topics], ["month", "Any date", months]] as const).map(([key, all, values]) => {
    const button = q(s, `[data-name="Dropdown · ${all}"]`)!;
    const box = document.createElement("div");
    box.className = "bl-dd";
    button.replaceWith(box);
    const menu = tpl.cloneNode(false) as HTMLElement;
    menu.classList.add("bl-menu");
    menu.setAttribute("role", "group");
    menu.setAttribute("aria-label", all);
    box.append(button, menu);
    const open = (on: boolean) => {
      box.classList.toggle("is-open", on);
      button.setAttribute("aria-expanded", String(on));
    };
    open(false);
    pressable(button, null, () => open(!box.classList.contains("is-open")));
    document.addEventListener("click", (e) => !box.contains(e.target as Node) && open(false));
    box.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      open(false);
      button.focus();
    });
    const rows = ["", ...values].map((value) => {
      const row = options[0].cloneNode(true) as HTMLElement;
      row.dataset.name = value || all;
      q(row, "p")!.textContent = value || all;
      pressable(row, null, () => {
        open(false);
        button.focus({ preventScroll: true });
        update({ [key]: value });
      });
      menu.append(row);
      return { row, value };
    });
    return () => {
      const pool = find(key);
      q(button, "p")!.textContent = state[key] || all;
      rows.forEach(({ row, value }) => {
        const on = state[key] === value;
        const n = value ? pool.filter((p) => (key === "topic" ? p.topics.includes(value) : p.month === value)).length : pool.length;
        dress(row, on ? optOn : optOff);
        row.setAttribute("aria-pressed", String(on));
        row.classList.toggle("is-empty", !n);
        q(row, "p:last-child")!.textContent = String(n);
      });
    };
  });

  // Results
  const results = q(s, '[data-name="Results line"]')!;
  const count = q(results, "p")!;
  count.setAttribute("aria-live", "polite");
  const clear = document.createElement("button");
  clear.type = "button";
  clear.className = "bl-clear";
  clear.textContent = "Clear filters";
  const reset = () => update({ q: (input.value = ""), industry: "", topic: "", month: "" });
  clear.addEventListener("click", reset);
  count.after(clear);

  const grid = q(s, '[data-name="Article grid"]')!;
  const cardTpl = q(grid, '[data-name^="Article ·"]')!.cloneNode(true) as HTMLElement;
  grid.classList.add("bl-grid");
  const card = (p: Post, cover: string) => {
    const c = cardTpl.cloneNode(true) as HTMLElement;
    c.dataset.name = `Article · ${p.title}`;
    q(c, '[data-name="Cover"]')!.style.backgroundImage = `url(${cover})`;
    saveCover(p.slug, cover);
    const [date, title, text] = qa(q(c, '[data-name="Copy"]')!, "p");
    date.textContent = p.date;
    title.textContent = p.title;
    if (DESIGNED[p.slug]) text.textContent = DESIGNED[p.slug].text;
    else text.remove();
    const tags = q(c, '[data-name="Tags"]')!;
    const tag = tags.firstElementChild as HTMLElement;
    tags.replaceChildren(
      ...[...new Set([...p.topics, ...p.industries.filter((i) => !(i === "AI" && p.topics.includes("AI UX")))])].slice(0, 3).map((name) => {
        const t = tag.cloneNode(true) as HTMLElement;
        q(t, "p")!.textContent = name;
        return t;
      }),
    );
    cardLink(c, title, p.slug);
    return c;
  };

  // Pages
  const pager = q(s, '[data-name="Pagination"]')!;
  const part = (name: string) => q(pager, `[data-name="Page ${name}"]`)!.cloneNode(true) as HTMLElement;
  const [prevTpl, onTpl, offTpl, gapTpl, nextTpl] = ["l", "1", "2", "…", "r"].map(part);
  pager.setAttribute("role", "navigation");
  pager.setAttribute("aria-label", "Pages");
  const pagerFor = (total: number) => {
    const go = (n: number) => () => update({ page: n }, true);
    const arrow = (tplEl: HTMLElement, label: string, n: number) => {
      const el = tplEl.cloneNode(true) as HTMLElement;
      if (n >= 1 && n <= total) pressable(el, label, go(n));
      else el.classList.add("is-off");
      return el;
    };
    const near = state.page <= 3 ? [1, 2, 3] : state.page >= total - 2 ? [total - 2, total - 1, total] : [state.page - 1, state.page, state.page + 1];
    const list = [...new Set([1, ...near, total])].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
    const items: HTMLElement[] = [];
    list.forEach((n, i) => {
      if (i && n - list[i - 1] > 1) items.push(gapTpl.cloneNode(true) as HTMLElement);
      const el = (n === state.page ? onTpl : offTpl).cloneNode(true) as HTMLElement;
      q(el, "p")!.textContent = String(n);
      pressable(el, `Page ${n}`, go(n));
      if (n === state.page) el.setAttribute("aria-current", "page");
      else if (n !== 1 && n !== total) el.classList.add("is-near");
      items.push(el);
    });
    pager.replaceChildren(arrow(prevTpl, "Previous page", state.page - 1), ...items, arrow(nextTpl, "Next page", state.page + 1));
    pager.hidden = total < 2;
  };

  function render() {
    const found = find();
    const filtered = !!(state.q || state.industry || state.topic || state.month);
    // Unfiltered, the newest article is already the big one at the top of the page.
    const list = filtered ? found : found.slice(1);
    const total = Math.max(1, Math.ceil(list.length / PER_PAGE));
    state.page = Math.min(state.page, total);
    const shown = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
    const covers = coversFor(shown);
    grid.replaceChildren(...shown.map((p, i) => card(p, covers[i])));
    if (!shown.length) {
      const none = document.createElement("p");
      none.className = "bl-none";
      none.textContent = "No articles match. Try another word or clear the filters.";
      grid.append(none);
    }
    count.textContent = `Showing ${shown.length} of ${found.length} articles`;
    clear.hidden = !filtered;
    const pool = find("industry");
    pills.forEach((el) => {
      const value = pillValue(el);
      const n = value ? pool.filter((p) => p.industries.includes(value)).length : pool.length;
      dress(el, state.industry === value ? pillOn : pillOff);
      el.setAttribute("aria-pressed", String(state.industry === value));
      el.classList.toggle("is-empty", !n);
      q(el, "p:last-child")!.textContent = String(n);
    });
    menus.forEach((m) => m());
    pagerFor(total);
    const url = new URLSearchParams();
    (["q", "industry", "topic", "month"] as const).forEach((k) => state[k] && url.set(k, state[k]));
    if (state.page > 1) url.set("page", String(state.page));
    history.replaceState(history.state, "", `${location.pathname}${url.size ? `?${url}` : ""}${location.hash}`);
  }
  return render;
}

function article(page: HTMLElement) {
  const back = q(page, '[data-name="Back to blog"]');
  if (back) {
    back.dataset.href = `${BASE}blog/`;
    back.classList.add("bl-press");
    back.setAttribute("role", "link");
    back.tabIndex = 0;
  }
  own(page, '[data-name="Details"], [data-name^="Project ·"] > .f, [data-name="Table"], [data-name="Steps"] > .f, [data-name="Keep reading"] [data-name="Cards"], [data-name="Red strip"]');
  qa(page, '[data-name^="Project ·"] > .f').forEach((row) => {
    row.classList.add("bl-pair");
    row.dataset.name = `Detail · ${row.dataset.name}`; // "Timeline" alone means the About page's timeline to fluid.ts
  });

  const body = q(page, ':scope > [data-name="02 Article"]');
  if (!body) return;
  body.classList.add("bl-article");
  qa(body, '[data-name^="Button"]').forEach((b) => {
    b.dataset.href = "#Let's Talk";
    b.setAttribute("role", "link");
    b.tabIndex = 0;
  });

  // A table keeps its columns and scrolls sideways when the screen is narrower than it is.
  qa(body, '[data-name="Table"]').forEach((table) => {
    const scroller = document.createElement("div");
    scroller.className = "bl-table";
    scroller.tabIndex = 0;
    scroller.setAttribute("role", "region");
    scroller.setAttribute("aria-label", "Comparison table");
    table.replaceWith(scroller);
    scroller.append(table);
  });

  // FAQ: same structure as the other pages, so the shared accordion runs it.
  qa(body, '[data-name="Question"]').forEach((item) => {
    const icon = q(item, '[data-name^="Lucide"]');
    const text = q(item, ":scope > p");
    if (!icon || !text) return;
    item.dataset.name = icon.dataset.name === "Lucide minus" ? "Item / open" : "Item / closed";
    icon.dataset.name = "Lucide / plus";
    text.style.width = text.style.height = "";
    const answer = document.createElement("div");
    answer.className = "f";
    answer.dataset.name = "Answer";
    answer.style.cssText = "align-self:stretch;flex-shrink:0;";
    text.replaceWith(answer);
    answer.append(text);
  });

  // Table of contents: each link goes to the heading with the same words.
  const anchor = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const headings = qa(body, "h3, h4");
  qa(body, "a[data-to]").forEach((a) => {
    const target = headings.find((h) => anchor(h.textContent ?? "") === anchor(a.dataset.to!) || anchor(h.textContent ?? "") === anchor(a.textContent ?? ""));
    if (!target) return a.replaceWith(...a.childNodes);
    a.addEventListener("click", (e) => {
      e.preventDefault();
      smoothTo(target, -120);
    });
  });

  // Share buttons follow the reader down the article.
  const share = q(body, '[data-name="Share (sticky)"]');
  if (share) {
    const rail = document.createElement("div");
    rail.className = "bl-rail";
    share.replaceWith(rail);
    rail.append(share);
    body.prepend(rail);
    share.dataset.own = "";
    // Step aside while something wider than the text passes behind the buttons.
    const wide = qa(body, '.bl-table, [data-name="Pull quote"], [data-name="Figure"]');
    const stepAside = () => {
      const s = share.getBoundingClientRect();
      const behind = wide.some((w) => {
        const t = w.getBoundingClientRect();
        return t.left < s.right && t.top < s.bottom + 24 && t.bottom > s.top - 24;
      });
      rail.classList.toggle("is-behind", behind);
    };
    if (wide.length) window.addEventListener("scroll", stepAside, { passive: true });
    const url = encodeURIComponent(location.origin + location.pathname);
    const title = encodeURIComponent(POSTS.find((p) => location.pathname.includes(p.slug))?.title ?? document.title);
    const open = (href: string) => () => window.open(href, "_blank", "noopener");
    pressable(q(share, '[data-name="Share li"]')!, "Share on LinkedIn", open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`));
    pressable(q(share, '[data-name="Share tw"]')!, "Share on X", open(`https://x.com/intent/tweet?text=${title}&url=${url}`));
    const label = q(share, ":scope > p")!;
    pressable(q(share, '[data-name="Share link"]')!, "Copy link", async () => {
      try {
        await navigator.clipboard.writeText(location.origin + location.pathname);
        label.textContent = "Copied";
      } catch {
        label.textContent = "Failed";
      }
      setTimeout(() => (label.textContent = "Share"), 1800);
    });
  }

  const more = q(page, ':scope > [data-name="Keep reading"] [data-name="Cards"]');
  if (more) {
    more.classList.add("bl-grid");
    qa(more, ":scope > .f").forEach((c) => {
      const title = q(c, '[data-name="Copy"] > p:last-child')!;
      const post = POSTS.find((p) => p.title === title.textContent?.trim());
      if (post) cardLink(c, title, post.slug);
    });
  }
}

/** Runs before the shared page setup; the returned step fills in the article list after it. */
export function blogPage(page: HTMLElement, kind: string) {
  if (kind === "blog") return listing(page);
  if (kind.startsWith("blog-")) article(page);
}
